import type { Block, Session, Zone } from './types';

export function zoneMinutes(zone: Zone): number {
  return zone.blocks.reduce((total, block) => total + block.minutes, 0);
}

export function sessionMinutes(session: Session): number {
  return session.zones.reduce((total, zone) => total + zoneMinutes(zone), 0);
}

/** Minutes elapsed before a given zone starts. */
export function zoneOffset(session: Session, zoneId: string): number {
  let offset = 0;
  for (const zone of session.zones) {
    if (zone.id === zoneId) break;
    offset += zoneMinutes(zone);
  }
  return offset;
}

/** "1h 25m" for totals, "45m" below the hour. */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

/** Minutes since midnight from "HH:MM"; null when unset or malformed. */
export function parseClock(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const mins = Number(match[2]);
  if (hours > 23 || mins > 59) return null;
  return hours * 60 + mins;
}

export function formatClock(minutesSinceMidnight: number): string {
  const wrapped = ((minutesSinceMidnight % 1440) + 1440) % 1440;
  const hours = Math.floor(wrapped / 60);
  const mins = wrapped % 60;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

/** Wall-clock time at a point in the session, when a start time is set. */
export function clockAt(session: Session, offsetMinutes: number): string | null {
  const start = parseClock(session.startTime);
  if (start === null) return null;
  return formatClock(start + offsetMinutes);
}

export function formatDate(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function todayISO(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export interface ScheduledBlock {
  block: Block;
  /** Minutes from the session start to this block. */
  at: number;
}

export interface ScheduledZone {
  zone: Zone;
  start: number;
  minutes: number;
  blocks: ScheduledBlock[];
}

/** Every clock offset in the session, resolved once. */
export function resolveSchedule(session: Session): ScheduledZone[] {
  const out: ScheduledZone[] = [];
  let running = 0;
  for (const zone of session.zones) {
    const start = running;
    const blocks: ScheduledBlock[] = [];
    for (const block of zone.blocks) {
      blocks.push({ block, at: running });
      running += block.minutes;
    }
    out.push({ zone, start, minutes: running - start, blocks });
  }
  return out;
}
