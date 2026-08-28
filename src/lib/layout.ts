import type { Block, Session, Zone } from './types';

export interface BlockLayout {
  block: Block;
  zoneId: string;
  index: number;
  /** Minutes from the start of the session to the top of this block. */
  offset: number;
}

export interface ZoneLayout {
  zone: Zone;
  offset: number;
  minutes: number;
  blocks: BlockLayout[];
}

export interface PlotLayout {
  zones: ZoneLayout[];
  total: number;
}

/** The session resolved into one vertical coordinate space, in minutes.
 *  `draft` lets a live resize reflow everything below it without a commit. */
export function layoutSession(
  session: Session,
  draft?: { blockId: string; minutes: number } | null,
  hiddenBlockId?: string | null,
): PlotLayout {
  let cursor = 0;
  const zones: ZoneLayout[] = session.zones.map((zone: Zone) => {
    const start = cursor;
    const blocks: BlockLayout[] = [];
    let index = 0;
    for (const block of zone.blocks) {
      if (block.id === hiddenBlockId) continue;
      const minutes =
        draft && draft.blockId === block.id ? draft.minutes : block.minutes;
      blocks.push({
        block: minutes === block.minutes ? block : { ...block, minutes },
        zoneId: zone.id,
        index,
        offset: cursor,
      });
      cursor += minutes;
      index += 1;
    }
    return { zone, offset: start, minutes: cursor - start, blocks };
  });
  return { zones, total: cursor };
}

/** Every position a dragged block could be dropped into, in minutes. */
export interface Slot {
  zoneId: string;
  index: number;
  at: number;
}

export function dropSlots(layout: PlotLayout): Slot[] {
  const slots: Slot[] = [];
  for (const zone of layout.zones) {
    zone.blocks.forEach((entry) => {
      slots.push({ zoneId: zone.zone.id, index: entry.index, at: entry.offset });
    });
    slots.push({
      zoneId: zone.zone.id,
      index: zone.blocks.length,
      at: zone.offset + zone.minutes,
    });
  }
  return slots;
}

/** Where a block sits now, so the keyboard can move it one step. */
export function findBlock(
  session: Session,
  blockId: string,
): { zoneIndex: number; index: number; block: Block } | null {
  for (let z = 0; z < session.zones.length; z += 1) {
    const index = session.zones[z].blocks.findIndex((block) => block.id === blockId);
    if (index >= 0) {
      return { zoneIndex: z, index, block: session.zones[z].blocks[index] };
    }
  }
  return null;
}

/** One step up or down, crossing zone boundaries the way a list would. */
export function stepTarget(
  session: Session,
  blockId: string,
  direction: -1 | 1,
): { zoneId: string; index: number } | null {
  const found = findBlock(session, blockId);
  if (!found) return null;
  const { zoneIndex, index } = found;
  const zones = session.zones;

  if (direction === -1) {
    if (index > 0) return { zoneId: zones[zoneIndex].id, index: index - 1 };
    if (zoneIndex === 0) return null;
    const previous = zones[zoneIndex - 1];
    return { zoneId: previous.id, index: previous.blocks.length };
  }

  const currentZone = zones[zoneIndex];
  if (index < currentZone.blocks.length - 1) {
    return { zoneId: currentZone.id, index: index + 1 };
  }
  if (zoneIndex === zones.length - 1) return null;
  return { zoneId: zones[zoneIndex + 1].id, index: 0 };
}
