import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Load } from '../lib/types';
import { LOADS, LOAD_LABEL } from '../lib/types';
import {
  clearExamples,
  createDrill,
  deleteDrill,
  hasExamples,
  loadExamples,
  updateDrill,
  useDB,
} from '../lib/store';
import { Icon } from '../components/Icon';
import './Drills.css';

export function Drills() {
  const db = useDB();
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');

  const drills = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const sorted = [...db.drills].sort((a, b) => a.name.localeCompare(b.name));
    if (!needle) return sorted;
    return sorted.filter(
      (drill) =>
        drill.name.toLowerCase().includes(needle) ||
        drill.detail.toLowerCase().includes(needle) ||
        drill.tags.some((tag) => tag.includes(needle)),
    );
  }, [db.drills, query]);

  const add = () => {
    const name = draft.trim();
    if (!name) return;
    createDrill({ name, detail: '', defaultMinutes: 10, load: 'moderate', tags: [] });
    setDraft('');
  };

  return (
    <div className="app">
      <header className="rail">
        <Link className="rail__brand" to="/">
          Rugby<span>Phase</span>
        </Link>
        <span className="meta">Drill library</span>
        <span className="spacer" />
        <div className="library__search drills__search">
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
        <Link className="btn" to="/">
          <Icon name="plot" size={15} />
          Sessions
        </Link>
      </header>

      <main className="drills">
        <form
          className="drills__new"
          onSubmit={(event) => {
            event.preventDefault();
            add();
          }}
        >
          <input
            className="field field--boxed"
            placeholder="Add a drill — name it the way you call it on the pitch"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="New drill name"
          />
          <button type="submit" className="btn btn--signal" disabled={!draft.trim()}>
            <Icon name="plus" size={15} />
            Add drill
          </button>
        </form>

        {db.drills.length === 0 ? (
          <div className="drills__empty">
            <h1>Your library starts empty, and that is the point.</h1>
            <p>
              Add the drills you actually run. Each one keeps a default duration and a
              load, so dropping it into a session already knows how long it takes.
            </p>
            <button type="button" className="btn" onClick={loadExamples}>
              Load example drills
            </button>
          </div>
        ) : (
          <>
            <div className="drills__head">
              <span className="label">Drill</span>
              <span className="label">Default</span>
              <span className="label">Load</span>
              <span className="label">Tags</span>
              <span />
            </div>

            <ul className="drills__list">
              {drills.map((drill) => (
                <li className="drillRow" key={drill.id}>
                  <div className="drillRow__main">
                    <div className="drillRow__nameLine">
                      <input
                        className="drillRow__name"
                        value={drill.name}
                        aria-label={`Name of ${drill.name}`}
                        onChange={(event) =>
                          updateDrill(drill.id, { name: event.target.value })
                        }
                      />
                      {drill.example && <span className="example-flag">Example</span>}
                    </div>
                    <input
                      className="drillRow__detail"
                      value={drill.detail}
                      placeholder="How it is run, in one line"
                      aria-label={`Detail for ${drill.name}`}
                      onChange={(event) =>
                        updateDrill(drill.id, { detail: event.target.value })
                      }
                    />
                  </div>

                  <div className="stepper">
                    <button
                      type="button"
                      className="btn btn--icon"
                      onClick={() =>
                        updateDrill(drill.id, {
                          defaultMinutes: Math.max(5, drill.defaultMinutes - 5),
                        })
                      }
                      aria-label={`Shorten ${drill.name} by 5 minutes`}
                    >
                      <Icon name="minus" size={13} />
                    </button>
                    <span className="fig stepper__value">{drill.defaultMinutes}m</span>
                    <button
                      type="button"
                      className="btn btn--icon"
                      onClick={() =>
                        updateDrill(drill.id, {
                          defaultMinutes: Math.min(90, drill.defaultMinutes + 5),
                        })
                      }
                      aria-label={`Lengthen ${drill.name} by 5 minutes`}
                    >
                      <Icon name="plus" size={13} />
                    </button>
                  </div>

                  <div className="segmented" role="group" aria-label={`Load for ${drill.name}`}>
                    {LOADS.map((entry) => (
                      <button
                        key={entry}
                        type="button"
                        className="segmented__item"
                        data-on={drill.load === entry ? 'true' : undefined}
                        data-load={entry}
                        aria-pressed={drill.load === entry}
                        onClick={() => updateDrill(drill.id, { load: entry as Load })}
                      >
                        {LOAD_LABEL[entry]}
                      </button>
                    ))}
                  </div>

                  <input
                    className="drillRow__tags"
                    value={drill.tags.join(', ')}
                    placeholder="tags"
                    aria-label={`Tags for ${drill.name}`}
                    onChange={(event) =>
                      updateDrill(drill.id, {
                        tags: event.target.value
                          .split(',')
                          .map((tag) => tag.trim().toLowerCase())
                          .filter(Boolean),
                      })
                    }
                  />

                  <button
                    type="button"
                    className="btn btn--icon btn--bare btn--danger drillRow__delete"
                    onClick={() => deleteDrill(drill.id)}
                    title="Delete drill"
                  >
                    <Icon name="trash" size={15} />
                    <span className="vh">Delete {drill.name}</span>
                  </button>
                </li>
              ))}
            </ul>

            {drills.length === 0 && (
              <p className="drills__none">
                No drill matches <strong>{query}</strong>.
              </p>
            )}

            {hasExamples(db) && (
              <div className="indexFoot">
                <span className="meta">
                  Example drills are written to show the library at work.
                </span>
                <button type="button" className="btn" onClick={clearExamples}>
                  Clear examples
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
