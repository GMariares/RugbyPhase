import { useSyncExternalStore } from 'react';
import type { Block, DB, Drill, Load, Session, Zone } from './types';
import { MAX_BLOCK, MIN_BLOCK } from './types';
import { todayISO } from './time';
import { exampleDB } from './example';

const KEY = 'rugbyphase.v1';

const EMPTY: DB = { version: 1, sessions: [], drills: [] };

export function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;
}

let state: DB = load();
const listeners = new Set<() => void>();

function load(): DB {
  if (typeof localStorage === 'undefined') return EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as DB;
    if (parsed?.version !== 1 || !Array.isArray(parsed.sessions)) return EMPTY;
    return parsed;
  } catch {
    // A corrupt or unreadable store must never blank the app on boot.
    return EMPTY;
  }
}

function commit(next: DB) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked (private mode): the session stays live in memory.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => state;

export function useDB(): DB {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useSession(id: string | undefined): Session | undefined {
  const db = useDB();
  return db.sessions.find((session) => session.id === id);
}

/* ---------- sessions ---------- */

function touch(session: Session): Session {
  return { ...session, updatedAt: Date.now() };
}

function replaceSession(next: Session) {
  commit({
    ...state,
    sessions: state.sessions.map((session) =>
      session.id === next.id ? touch(next) : session,
    ),
  });
}

export function createSession(name = 'Untitled session'): Session {
  const now = Date.now();
  const session: Session = {
    id: uid(),
    name,
    date: todayISO(),
    startTime: '',
    budgetMinutes: 90,
    zones: [{ id: uid(), name: 'Warm-up', blocks: [] }],
    createdAt: now,
    updatedAt: now,
  };
  commit({ ...state, sessions: [session, ...state.sessions] });
  return session;
}

export function updateSession(id: string, patch: Partial<Session>) {
  const session = state.sessions.find((candidate) => candidate.id === id);
  if (!session) return;
  replaceSession({ ...session, ...patch });
}

export function deleteSession(id: string) {
  commit({
    ...state,
    sessions: state.sessions.filter((session) => session.id !== id),
  });
}

export function duplicateSession(id: string): Session | undefined {
  const session = state.sessions.find((candidate) => candidate.id === id);
  if (!session) return undefined;
  const now = Date.now();
  const copy: Session = {
    ...session,
    id: uid(),
    name: `${session.name} (copy)`,
    example: false,
    zones: session.zones.map((zone) => ({
      ...zone,
      id: uid(),
      blocks: zone.blocks.map((block) => ({ ...block, id: uid() })),
    })),
    createdAt: now,
    updatedAt: now,
  };
  commit({ ...state, sessions: [copy, ...state.sessions] });
  return copy;
}

/* ---------- zones ---------- */

function withZones(sessionId: string, fn: (zones: Zone[]) => Zone[]) {
  const session = state.sessions.find((candidate) => candidate.id === sessionId);
  if (!session) return;
  replaceSession({ ...session, zones: fn(session.zones) });
}

export function addZone(sessionId: string, name = 'New zone'): string {
  const id = uid();
  withZones(sessionId, (zones) => [...zones, { id, name, blocks: [] }]);
  return id;
}

export function renameZone(sessionId: string, zoneId: string, name: string) {
  withZones(sessionId, (zones) =>
    zones.map((zone) => (zone.id === zoneId ? { ...zone, name } : zone)),
  );
}

export function deleteZone(sessionId: string, zoneId: string) {
  withZones(sessionId, (zones) => zones.filter((zone) => zone.id !== zoneId));
}

export function moveZone(sessionId: string, zoneId: string, delta: number) {
  withZones(sessionId, (zones) => {
    const from = zones.findIndex((zone) => zone.id === zoneId);
    const to = from + delta;
    if (from < 0 || to < 0 || to >= zones.length) return zones;
    const next = [...zones];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    return next;
  });
}

/* ---------- blocks ---------- */

export function clampMinutes(minutes: number): number {
  return Math.min(MAX_BLOCK, Math.max(MIN_BLOCK, Math.round(minutes)));
}

export function addBlock(
  sessionId: string,
  zoneId: string,
  block: Omit<Block, 'id'>,
  index?: number,
): string {
  const id = uid();
  withZones(sessionId, (zones) =>
    zones.map((zone) => {
      if (zone.id !== zoneId) return zone;
      const blocks = [...zone.blocks];
      const at = index ?? blocks.length;
      blocks.splice(at, 0, { ...block, id, minutes: clampMinutes(block.minutes) });
      return { ...zone, blocks };
    }),
  );
  return id;
}

export function updateBlock(sessionId: string, blockId: string, patch: Partial<Block>) {
  withZones(sessionId, (zones) =>
    zones.map((zone) => ({
      ...zone,
      blocks: zone.blocks.map((block) =>
        block.id === blockId
          ? {
              ...block,
              ...patch,
              minutes: clampMinutes(patch.minutes ?? block.minutes),
            }
          : block,
      ),
    })),
  );
}

export function deleteBlock(sessionId: string, blockId: string) {
  withZones(sessionId, (zones) =>
    zones.map((zone) => ({
      ...zone,
      blocks: zone.blocks.filter((block) => block.id !== blockId),
    })),
  );
}

/** Move a block to an explicit slot. Index is measured in the target zone
 *  after the block has been lifted out of its old position. */
export function moveBlock(
  sessionId: string,
  blockId: string,
  toZoneId: string,
  toIndex: number,
) {
  withZones(sessionId, (zones) => {
    let moved: Block | undefined;
    const lifted = zones.map((zone) => {
      const found = zone.blocks.find((block) => block.id === blockId);
      if (!found) return zone;
      moved = found;
      return { ...zone, blocks: zone.blocks.filter((block) => block.id !== blockId) };
    });
    if (!moved) return zones;
    return lifted.map((zone) => {
      if (zone.id !== toZoneId) return zone;
      const blocks = [...zone.blocks];
      blocks.splice(Math.max(0, Math.min(toIndex, blocks.length)), 0, moved as Block);
      return { ...zone, blocks };
    });
  });
}

/* ---------- drills ---------- */

export function createDrill(drill: Omit<Drill, 'id' | 'updatedAt'>): Drill {
  const created: Drill = { ...drill, id: uid(), updatedAt: Date.now() };
  commit({ ...state, drills: [created, ...state.drills] });
  return created;
}

export function updateDrill(id: string, patch: Partial<Drill>) {
  commit({
    ...state,
    drills: state.drills.map((drill) =>
      drill.id === id ? { ...drill, ...patch, updatedAt: Date.now() } : drill,
    ),
  });
}

export function deleteDrill(id: string) {
  commit({ ...state, drills: state.drills.filter((drill) => drill.id !== id) });
}

/* ---------- whole store ---------- */

/** Writes the authored demonstration set. Everything it adds is flagged
 *  `example: true` and is removable in one action. */
export function loadExamples() {
  const seed = exampleDB();
  commit({
    version: 1,
    sessions: [...seed.sessions, ...state.sessions],
    drills: [...seed.drills, ...state.drills],
  });
}

export function clearExamples() {
  commit({
    version: 1,
    sessions: state.sessions.filter((session) => !session.example),
    drills: state.drills.filter((drill) => !drill.example),
  });
}

export function hasExamples(db: DB): boolean {
  return db.sessions.some((s) => s.example) || db.drills.some((d) => d.example);
}

export type { Load };
