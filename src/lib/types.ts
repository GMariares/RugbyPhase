/* Load levels are deliberately plain. The product has NOT decided whether the
   scale is RPE, heart-rate zones, or a coach's own judgement — see PRODUCT.md.
   Until it does, these three carry no sport-science claim. */
export type Load = 'low' | 'moderate' | 'high';

export const LOADS: Load[] = ['low', 'moderate', 'high'];

export const LOAD_LABEL: Record<Load, string> = {
  low: 'Low',
  moderate: 'Mod',
  high: 'High',
};

export interface Drill {
  id: string;
  name: string;
  /** What the drill is and how it is run. Optional: a name is often enough. */
  detail: string;
  /** Minutes suggested when the drill is placed into a session. */
  defaultMinutes: number;
  load: Load;
  tags: string[];
  /** Authored demonstration content, clearly marked so a coach can clear it. */
  example?: boolean;
  updatedAt: number;
}

export interface Block {
  id: string;
  /** The library drill this came from, if any. Blocks stay editable in place. */
  drillId: string | null;
  name: string;
  minutes: number;
  load: Load;
  note: string;
}

export interface Zone {
  id: string;
  /** The coach's own name for this part of the session. */
  name: string;
  blocks: Block[];
}

export interface Session {
  id: string;
  name: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** Wall-clock start, HH:MM. Empty when the coach has not fixed one. */
  startTime: string;
  /** Minutes the session is allowed to run. The plot draws the limit. */
  budgetMinutes: number;
  zones: Zone[];
  example?: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface DB {
  version: 1;
  sessions: Session[];
  drills: Drill[];
}

export const MIN_BLOCK = 5;
export const MAX_BLOCK = 90;
export const STEP = 5;
