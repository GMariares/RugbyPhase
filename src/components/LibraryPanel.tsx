import { useMemo, useRef, useState } from 'react';
import type { Load, Session } from '../lib/types';
import { LOADS, LOAD_LABEL } from '../lib/types';
import { addBlock, addZone, createDrill, loadExamples, useDB } from '../lib/store';
import { Icon } from './Icon';
import './LibraryPanel.css';

export function LibraryPanel({
  session,
  targetZoneId,
  onClose,
  onZoneChange,
}: {
  session: Session;
  targetZoneId: string;
  onClose: () => void;
  onZoneChange: (zoneId: string) => void;
}) {
  const db = useDB();
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftMinutes, setDraftMinutes] = useState(10);
  const [draftLoad, setDraftLoad] = useState<Load>('moderate');
  const [added, setAdded] = useState<string | null>(null);
  const timer = useRef<number | null>(null);

  const tags = useMemo(() => {
    const all = new Set<string>();
    db.drills.forEach((drill) => drill.tags.forEach((entry) => all.add(entry)));
    return [...all].sort();
  }, [db.drills]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return db.drills.filter((drill) => {
      if (tag && !drill.tags.includes(tag)) return false;
      if (!needle) return true;
      return (
        drill.name.toLowerCase().includes(needle) ||
        drill.detail.toLowerCase().includes(needle) ||
        drill.tags.some((entry) => entry.includes(needle))
      );
    });
  }, [db.drills, query, tag]);

  const flash = (id: string) => {
    setAdded(id);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(null), 1100);
  };

  const zone = session.zones.find((entry) => entry.id === targetZoneId) ?? session.zones[0];

  /* A drill has to land somewhere. If every zone has been deleted, the first
     one is created rather than letting the click do nothing. */
  const landingZone = (): string => {
    if (zone) return zone.id;
    const created = addZone(session.id, 'Warm-up');
    onZoneChange(created);
    return created;
  };

  const place = (drillId: string) => {
    const drill = db.drills.find((entry) => entry.id === drillId);
    if (!drill) return;
    addBlock(session.id, landingZone(), {
      drillId: drill.id,
      name: drill.name,
      minutes: drill.defaultMinutes,
      load: drill.load,
      note: '',
    });
    flash(drill.id);
  };

  const createAndPlace = () => {
    const name = draftName.trim();
    if (!name) return;
    const drill = createDrill({
      name,
      detail: '',
      defaultMinutes: draftMinutes,
      load: draftLoad,
      tags: [],
    });
    addBlock(session.id, landingZone(), {
      drillId: drill.id,
      name: drill.name,
      minutes: drill.defaultMinutes,
      load: drill.load,
      note: '',
    });
    setDraftName('');
    flash(drill.id);
  };

  return (
    <aside className="library" aria-label="Drill library">
      <header className="library__head">
        <h2 className="stencil library__title">Drill library</h2>
        <button type="button" className="btn btn--icon btn--bare" onClick={onClose}>
          <Icon name="close" size={16} />
          <span className="vh">Close the drill library</span>
        </button>
      </header>

      <div className="library__target">
        <label className="label" htmlFor="library-zone">
          Placing into
        </label>
        {session.zones.length === 0 ? (
          <p className="hint library__noZone">
            This session has no zones yet. The first drill you add starts one.
          </p>
        ) : (
          <select
            id="library-zone"
            className="field field--boxed"
            value={zone?.id ?? ''}
            onChange={(event) => onZoneChange(event.target.value)}
          >
            {session.zones.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="library__search">
        <Icon name="search" size={15} />
        <input
          className="field"
          type="search"
          placeholder="Search drills"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search drills"
        />
      </div>

      {tags.length > 0 && (
        <div className="library__tags">
          <button
            type="button"
            className="tag"
            data-on={tag === null ? 'true' : undefined}
            onClick={() => setTag(null)}
          >
            All
          </button>
          {tags.map((entry) => (
            <button
              key={entry}
              type="button"
              className="tag"
              data-on={tag === entry ? 'true' : undefined}
              onClick={() => setTag(tag === entry ? null : entry)}
            >
              {entry}
            </button>
          ))}
        </div>
      )}

      <ul className="library__list">
        {results.map((drill) => (
          <li key={drill.id}>
            <button
              type="button"
              className="drill"
              data-added={added === drill.id ? 'true' : undefined}
              onClick={() => place(drill.id)}
            >
              <span className="drill__bar hatch" data-load={drill.load} aria-hidden="true" />
              <span className="drill__body">
                <span className="drill__name">{drill.name}</span>
                {drill.detail && <span className="drill__detail">{drill.detail}</span>}
              </span>
              <span className="drill__side">
                <span className="fig drill__mins">{drill.defaultMinutes}m</span>
                <span className="load-chip" data-load={drill.load}>
                  {LOAD_LABEL[drill.load]}
                </span>
              </span>
              <span className="drill__cue" aria-hidden="true">
                <Icon name={added === drill.id ? 'check' : 'plus'} size={15} />
              </span>
              <span className="vh">
                Add {drill.name} to {zone ? zone.name : 'a new zone'}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {results.length === 0 && (
        <div className="library__empty">
          {db.drills.length === 0 ? (
            <>
              <p>
                The library is empty. Build it as you plan — every drill you write here
                is reusable in the next session.
              </p>
              <button type="button" className="btn" onClick={loadExamples}>
                Load example drills
              </button>
            </>
          ) : (
            <p>
              No drill matches <strong>{query || tag}</strong>. Write it below and it
              joins the library.
            </p>
          )}
        </div>
      )}

      <form
        className="library__new"
        onSubmit={(event) => {
          event.preventDefault();
          createAndPlace();
        }}
      >
        <label className="label" htmlFor="new-drill">
          New drill
        </label>
        <input
          id="new-drill"
          className="field field--boxed"
          placeholder="Name it the way you call it"
          value={draftName}
          onChange={(event) => setDraftName(event.target.value)}
        />
        <div className="library__newRow">
          <div className="stepper">
            <button
              type="button"
              className="btn btn--icon"
              onClick={() => setDraftMinutes((value) => Math.max(5, value - 5))}
              aria-label="5 minutes shorter"
            >
              <Icon name="minus" size={13} />
            </button>
            <span className="fig stepper__value">{draftMinutes}m</span>
            <button
              type="button"
              className="btn btn--icon"
              onClick={() => setDraftMinutes((value) => Math.min(90, value + 5))}
              aria-label="5 minutes longer"
            >
              <Icon name="plus" size={13} />
            </button>
          </div>
          <div className="segmented" role="group" aria-label="Load">
            {LOADS.map((entry) => (
              <button
                key={entry}
                type="button"
                className="segmented__item"
                data-on={draftLoad === entry ? 'true' : undefined}
                data-load={entry}
                onClick={() => setDraftLoad(entry)}
              >
                {LOAD_LABEL[entry]}
              </button>
            ))}
          </div>
          <button type="submit" className="btn btn--signal" disabled={!draftName.trim()}>
            Add
          </button>
        </div>
      </form>
    </aside>
  );
}
