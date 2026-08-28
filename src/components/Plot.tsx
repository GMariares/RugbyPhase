import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Load, Session } from '../lib/types';
import { LOADS, LOAD_LABEL, MAX_BLOCK, MIN_BLOCK, STEP } from '../lib/types';
import { dropSlots, layoutSession, stepTarget, type Slot } from '../lib/layout';
import { clockAt, formatDuration } from '../lib/time';
import {
  addZone,
  deleteBlock,
  deleteZone,
  moveBlock,
  moveZone,
  renameZone,
  updateBlock,
} from '../lib/store';
import { Icon } from './Icon';
import './Plot.css';

function usePxPerMin(): number {
  const [ppm, setPpm] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
      ? 5.4
      : 7,
  );
  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)');
    const update = () => setPpm(query.matches ? 5.4 : 7);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return ppm;
}

/* A dragged block is lifted out of the layout while it moves, so the element
   that received the pointerdown unmounts mid-drag. The listeners therefore
   live on the window, never on that element. */
function attach(move: (event: PointerEvent) => void, end: () => void) {
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}

function detach(move: (event: PointerEvent) => void, end: () => void) {
  window.removeEventListener('pointermove', move);
  window.removeEventListener('pointerup', end);
  window.removeEventListener('pointercancel', end);
}

interface DragState {
  blockId: string;
  startOffset: number;
  grabWithin: number;
  dy: number;
  slot: Slot | null;
}

export function Plot({
  session,
  selectedId,
  onSelect,
  onAddToZone,
}: {
  session: Session;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onAddToZone: (zoneId: string) => void;
}) {
  const ppm = usePxPerMin();
  const contentRef = useRef<HTMLDivElement>(null);
  const [resize, setResize] = useState<{ blockId: string; minutes: number } | null>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  /* The snap is the signature moment: a duration lands on a 5-minute tick and
     the instrument registers it. `n` remounts the mark so a second snap on the
     same block replays rather than sitting still. */
  const [snap, setSnap] = useState<{ id: string; n: number } | null>(null);
  const snapTimer = useRef<number | null>(null);

  const flashSnap = useCallback((id: string) => {
    setSnap((current) => ({ id, n: (current?.n ?? 0) + 1 }));
    if (snapTimer.current) window.clearTimeout(snapTimer.current);
    snapTimer.current = window.setTimeout(() => setSnap(null), 620);
  }, []);

  useEffect(
    () => () => {
      if (snapTimer.current) window.clearTimeout(snapTimer.current);
    },
    [],
  );

  const setMinutes = useCallback(
    (blockId: string, minutes: number) => {
      updateBlock(session.id, blockId, { minutes });
      flashSnap(blockId);
    },
    [session.id, flashSnap],
  );

  const layout = useMemo(
    () => layoutSession(session, resize, drag?.blockId ?? null),
    [session, resize, drag?.blockId],
  );
  const slots = useMemo(() => dropSlots(layout), [layout]);

  const dragged = drag
    ? session.zones.flatMap((z) => z.blocks).find((b) => b.id === drag.blockId)
    : undefined;

  const liveTotal = layout.total + (dragged?.minutes ?? 0);
  const span = Math.max(liveTotal, session.budgetMinutes) + 10;
  const over = liveTotal - session.budgetMinutes;

  /* ---- resize: drag the bottom edge, snap to the 5-minute grid ---- */
  const beginResize = (event: React.PointerEvent, blockId: string, minutes: number) => {
    event.preventDefault();
    event.stopPropagation();
    const startY = event.clientY;

    const move = (moveEvent: PointerEvent) => {
      const raw = minutes + (moveEvent.clientY - startY) / ppm;
      const snapped = Math.min(
        MAX_BLOCK,
        Math.max(MIN_BLOCK, Math.round(raw / STEP) * STEP),
      );
      setResize({ blockId, minutes: snapped });
    };
    const end = () => {
      setResize((current) => {
        if (current && current.minutes !== minutes) {
          updateBlock(session.id, blockId, { minutes: current.minutes });
          flashSnap(blockId);
        }
        return null;
      });
      detach(move, end);
    };
    attach(move, end);
  };

  /* ---- reorder: lift a block and drop it into a slot ---- */
  const beginDrag = (event: React.PointerEvent, blockId: string, offset: number) => {
    event.preventDefault();
    event.stopPropagation();
    const startY = event.clientY;
    const rect = contentRef.current?.getBoundingClientRect();
    const grabWithin = rect ? (startY - rect.top) / ppm - offset : 0;
    onSelect(blockId);

    let latest: DragState = { blockId, startOffset: offset, grabWithin, dy: 0, slot: null };
    setDrag(latest);

    const move = (moveEvent: PointerEvent) => {
      const dy = moveEvent.clientY - startY;
      const box = contentRef.current?.getBoundingClientRect();
      const topMinutes = box
        ? (moveEvent.clientY - box.top) / ppm - grabWithin
        : offset + dy / ppm;
      let nearest: Slot | null = null;
      let best = Infinity;
      for (const slot of slotsRef.current) {
        const distance = Math.abs(slot.at - topMinutes);
        if (distance < best) {
          best = distance;
          nearest = slot;
        }
      }
      latest = { blockId, startOffset: offset, grabWithin, dy, slot: nearest };
      setDrag(latest);
    };
    const end = () => {
      if (latest.slot) {
        moveBlock(session.id, blockId, latest.slot.zoneId, latest.slot.index);
      }
      setDrag(null);
      detach(move, end);
    };
    attach(move, end);
  };

  const slotsRef = useRef<Slot[]>(slots);
  useEffect(() => {
    slotsRef.current = slots;
  }, [slots]);

  const nudge = useCallback(
    (blockId: string, direction: -1 | 1) => {
      const target = stepTarget(session, blockId, direction);
      if (target) moveBlock(session.id, blockId, target.zoneId, target.index);
    },
    [session],
  );

  const onBlockKeyDown = (event: React.KeyboardEvent, blockId: string, minutes: number) => {
    if (event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      event.preventDefault();
      nudge(blockId, event.key === 'ArrowUp' ? -1 : 1);
      return;
    }
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      setMinutes(blockId, minutes + STEP);
    }
    if (event.key === '-' || event.key === '_') {
      event.preventDefault();
      setMinutes(blockId, minutes - STEP);
    }
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      deleteBlock(session.id, blockId);
      onSelect(null);
    }
  };

  const ticks: number[] = [];
  for (let minute = 0; minute <= Math.ceil(span / 15) * 15; minute += 5) ticks.push(minute);

  return (
    <div
      className="plot"
      style={{ '--px-per-min': ppm } as React.CSSProperties}
      data-dragging={drag ? 'true' : undefined}
    >
      <div className="plot__axis" aria-hidden="true">
        <div className="plot__axisInner" style={{ minHeight: span * ppm }}>
          {ticks.map((minute) => (
            <div
              key={minute}
              className="plot__tick"
              data-major={minute % 15 === 0 ? 'true' : undefined}
              data-first={minute === 0 ? 'true' : undefined}
              style={{ top: minute * ppm }}
            >
              {minute % 15 === 0 && (
                <span className="plot__tickLabel fig">
                  {clockAt(session, minute) ?? `${minute}m`}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="plot__zones">
        <div className="plot__zonesInner" style={{ minHeight: span * ppm }}>
          {layout.zones.map((entry, zoneIndex) => (
            <div
              key={entry.zone.id}
              className="plot__zone"
              style={{ top: entry.offset * ppm, height: Math.max(entry.minutes * ppm, 30) }}
              data-empty={entry.minutes === 0 ? 'true' : undefined}
            >
              <div className="plot__zoneHead">
                <input
                  className="plot__zoneName stencil"
                  value={entry.zone.name}
                  aria-label={`Zone name, currently ${entry.zone.name}`}
                  onChange={(event) =>
                    renameZone(session.id, entry.zone.id, event.target.value)
                  }
                />
                <span className="plot__zoneMins fig">{formatDuration(entry.minutes)}</span>
              </div>
              <div className="plot__zoneTools">
                <button
                  type="button"
                  className="btn btn--icon btn--bare"
                  onClick={() => onAddToZone(entry.zone.id)}
                  title={`Add a drill to ${entry.zone.name}`}
                >
                  <Icon name="plus" size={14} />
                  <span className="vh">Add a drill to {entry.zone.name}</span>
                </button>
                <button
                  type="button"
                  className="btn btn--icon btn--bare"
                  disabled={zoneIndex === 0}
                  onClick={() => moveZone(session.id, entry.zone.id, -1)}
                  title="Move zone earlier"
                >
                  <Icon name="up" size={14} />
                  <span className="vh">Move {entry.zone.name} earlier</span>
                </button>
                <button
                  type="button"
                  className="btn btn--icon btn--bare"
                  disabled={zoneIndex === layout.zones.length - 1}
                  onClick={() => moveZone(session.id, entry.zone.id, 1)}
                  title="Move zone later"
                >
                  <Icon name="down" size={14} />
                  <span className="vh">Move {entry.zone.name} later</span>
                </button>
                <button
                  type="button"
                  className="btn btn--icon btn--bare btn--danger"
                  onClick={() => deleteZone(session.id, entry.zone.id)}
                  title="Delete zone"
                >
                  <Icon name="trash" size={14} />
                  <span className="vh">
                    Delete {entry.zone.name} and its {entry.zone.blocks.length} drills
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="plot__field">
        <div
          className="plot__content graph"
          ref={contentRef}
          style={{ minHeight: span * ppm }}
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) onSelect(null);
          }}
        >
          <div
            className="plot__limit"
            style={{ top: session.budgetMinutes * ppm }}
            aria-hidden="true"
          >
            <span className="plot__limitLabel fig">
              limit {formatDuration(session.budgetMinutes)}
            </span>
          </div>
          {over > 0 && (
            <div
              className="plot__over"
              style={{ top: session.budgetMinutes * ppm, height: over * ppm }}
              aria-hidden="true"
            />
          )}

          {layout.zones.map((entry) =>
            entry.minutes === 0 ? (
              <button
                type="button"
                key={`${entry.zone.id}-empty`}
                className="plot__emptyZone"
                style={{ top: entry.offset * ppm }}
                onClick={() => onAddToZone(entry.zone.id)}
              >
                {entry.zone.name} is empty — add a drill
              </button>
            ) : null,
          )}

          {layout.zones.flatMap((entry) =>
            entry.blocks.map(({ block, offset }) => {
              const height = block.minutes * ppm;
              const size = height >= 62 ? 'full' : height >= 40 ? 'mid' : 'tight';
              const selected = selectedId === block.id;
              return (
                <div
                  key={block.id}
                  id={`block-${block.id}`}
                  className="block hatch"
                  data-load={block.load}
                  data-size={size}
                  data-selected={selected ? 'true' : undefined}
                  style={{ top: offset * ppm, height }}
                  tabIndex={0}
                  role="group"
                  aria-label={`${block.name}, ${block.minutes} minutes, ${LOAD_LABEL[block.load]} load, in ${entry.zone.name}`}
                  onPointerDown={() => onSelect(block.id)}
                  onFocus={() => onSelect(block.id)}
                  onKeyDown={(event) => onBlockKeyDown(event, block.id, block.minutes)}
                >
                  <button
                    type="button"
                    className="block__grip"
                    onPointerDown={(event) => beginDrag(event, block.id, offset)}
                    title="Drag to move, or Alt with the arrow keys"
                  >
                    <Icon name="grip" size={14} />
                    <span className="vh">Move {block.name}</span>
                  </button>

                  <div className="block__body">
                    <p className="block__name">{block.name}</p>
                    {block.note && <p className="block__note">{block.note}</p>}
                  </div>

                  <div className="block__side">
                    <span className="block__mins fig">{block.minutes}m</span>
                    <button
                      type="button"
                      className="load-chip"
                      data-load={block.load}
                      onClick={() =>
                        updateBlock(session.id, block.id, {
                          load: LOADS[
                            (LOADS.indexOf(block.load) + 1) % LOADS.length
                          ] as Load,
                        })
                      }
                      title="Cycle load"
                    >
                      {LOAD_LABEL[block.load]}
                      <span className="vh">
                        load on {block.name}, currently {LOAD_LABEL[block.load]}.
                        Activate to change.
                      </span>
                    </button>
                    <div className="block__controls">
                      <button
                        type="button"
                        className="btn btn--icon btn--bare"
                        disabled={block.minutes <= MIN_BLOCK}
                        onClick={() => setMinutes(block.id, block.minutes - STEP)}
                        title="5 minutes shorter"
                      >
                        <Icon name="minus" size={13} />
                        <span className="vh">Make {block.name} 5 minutes shorter</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--icon btn--bare"
                        disabled={block.minutes >= MAX_BLOCK}
                        onClick={() => setMinutes(block.id, block.minutes + STEP)}
                        title="5 minutes longer"
                      >
                        <Icon name="plus" size={13} />
                        <span className="vh">Make {block.name} 5 minutes longer</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--icon btn--bare btn--danger"
                        onClick={() => {
                          deleteBlock(session.id, block.id);
                          onSelect(null);
                        }}
                        title="Remove from session"
                      >
                        <Icon name="trash" size={13} />
                        <span className="vh">Remove {block.name} from the session</span>
                      </button>
                    </div>
                  </div>

                  {snap?.id === block.id && (
                    <span className="block__snap" key={snap.n} aria-hidden="true" />
                  )}

                  <button
                    type="button"
                    className="block__resize"
                    onPointerDown={(event) => beginResize(event, block.id, block.minutes)}
                    title="Drag to change duration"
                    tabIndex={-1}
                  >
                    <span className="vh">Resize {block.name}</span>
                  </button>
                </div>
              );
            }),
          )}

          {drag?.slot && (
            <div
              className="plot__drop"
              style={{ top: drag.slot.at * ppm }}
              aria-hidden="true"
            />
          )}

          {drag && dragged && (
            <div
              className="block block--ghost hatch"
              data-load={dragged.load}
              data-size="tight"
              style={{
                top: drag.startOffset * ppm + drag.dy,
                height: dragged.minutes * ppm,
              }}
              aria-hidden="true"
            >
              <div className="block__body">
                <p className="block__name">{dragged.name}</p>
              </div>
              <div className="block__side">
                <span className="block__mins fig">{dragged.minutes}m</span>
              </div>
            </div>
          )}
        </div>

        <div className="plot__tail">
          <button
            type="button"
            className="btn"
            onClick={() => addZone(session.id, 'New zone')}
          >
            <Icon name="plus" size={14} />
            Add zone
          </button>
          <p className="hint">
            Drag a block to move it, or its bottom edge to change the duration.
            Keyboard: <kbd>+</kbd> and <kbd>−</kbd> resize, <kbd>Alt</kbd> with the
            arrow keys moves.
          </p>
        </div>
      </div>
    </div>
  );
}
