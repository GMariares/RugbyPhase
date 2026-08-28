import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSession, updateSession } from '../lib/store';
import { formatDuration, sessionMinutes } from '../lib/time';
import { Plot } from '../components/Plot';
import { LoadProfile } from '../components/LoadProfile';
import { LoadKey } from '../components/LoadKey';
import { LibraryPanel } from '../components/LibraryPanel';
import { Icon } from '../components/Icon';
import './Builder.css';

export function Builder() {
  const { id } = useParams();
  const session = useSession(id);
  const [selected, setSelected] = useState<string | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [targetZone, setTargetZone] = useState<string>('');
  const total = session ? sessionMinutes(session) : 0;

  /* The other half of the snap: the running total re-arms whenever the plot
     changes underneath it. Keyed remount so it replays, skipped on first paint. */
  const [pulse, setPulse] = useState(0);
  const firstPaint = useRef(true);
  useEffect(() => {
    if (firstPaint.current) {
      firstPaint.current = false;
      return;
    }
    setPulse((count) => count + 1);
  }, [total]);

  if (!session) {
    return (
      <div className="app">
        <div className="rail">
          <Link className="rail__brand" to="/">
            Rugby<span>Phase</span>
          </Link>
        </div>
        <div className="missing">
          <h1>That session is not in this browser.</h1>
          <p>
            RugbyPhase keeps sessions on the device that made them. Open it on the
            machine you planned it on, or start a new one.
          </p>
          <Link className="btn btn--signal" to="/">
            Back to sessions
          </Link>
        </div>
      </div>
    );
  }

  const difference = total - session.budgetMinutes;
  const zoneForLibrary = targetZone || session.zones[0]?.id || '';

  const openLibrary = (zoneId: string) => {
    setTargetZone(zoneId);
    setLibraryOpen(true);
  };

  const focusBlock = (blockId: string) => {
    setSelected(blockId);
    document
      .getElementById(`block-${blockId}`)
      ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };

  return (
    <div className="app">
      <a className="skip-link" href="#plot">
        Skip to the session plot
      </a>

      <header className="builderRail">
        <div className="builderRail__row">
          <Link className="btn btn--icon btn--bare" to="/" title="All sessions">
            <Icon name="back" size={16} />
            <span className="vh">Back to all sessions</span>
          </Link>
          <input
            className="builderRail__name"
            value={session.name}
            aria-label="Session name"
            onChange={(event) => updateSession(session.id, { name: event.target.value })}
          />
          {session.example && <span className="example-flag">Example</span>}
          <span className="spacer" />
          <Link className="btn" to={`/session/${session.id}/plan`}>
            <Icon name="sheet" size={15} />
            Pitch sheet
          </Link>
          <button
            type="button"
            className="btn btn--signal"
            onClick={() => openLibrary(zoneForLibrary)}
            aria-expanded={libraryOpen}
          >
            <Icon name="library" size={15} />
            Drills
          </button>
        </div>

        <div className="builderRail__row builderRail__row--instrument">
          <label className="inputPair">
            <span className="label">Date</span>
            <input
              type="date"
              className="field"
              value={session.date}
              onChange={(event) => updateSession(session.id, { date: event.target.value })}
            />
          </label>
          <label className="inputPair">
            <span className="label">Start</span>
            <input
              type="time"
              className="field"
              value={session.startTime}
              onChange={(event) =>
                updateSession(session.id, { startTime: event.target.value })
              }
            />
          </label>
          <label className="inputPair inputPair--narrow">
            <span className="label">Limit</span>
            <input
              type="number"
              className="field fig"
              min={15}
              max={240}
              step={5}
              value={session.budgetMinutes}
              onChange={(event) =>
                updateSession(session.id, {
                  budgetMinutes: Math.max(15, Number(event.target.value) || 15),
                })
              }
            />
          </label>

          <div className="builderRail__profile">
            <div className="builderRail__profileHead">
              <span className="label">Load profile</span>
              <LoadKey />
            </div>
            <LoadProfile session={session} height={30} interactive onPick={focusBlock} />
          </div>

          <div className="readout" data-over={difference > 0 ? 'true' : undefined}>
            <span className="readout__value fig" key={pulse}>
              {formatDuration(total)}
            </span>
            <span className="readout__note fig">
              {difference === 0
                ? 'on the limit'
                : difference > 0
                  ? `${formatDuration(difference)} over`
                  : `${formatDuration(-difference)} spare`}
            </span>
          </div>
        </div>
      </header>

      <main className="builderBody" id="plot">
        <Plot
          session={session}
          selectedId={selected}
          onSelect={setSelected}
          onAddToZone={openLibrary}
        />
        {libraryOpen && (
          <LibraryPanel
            session={session}
            targetZoneId={zoneForLibrary}
            onClose={() => setLibraryOpen(false)}
            onZoneChange={setTargetZone}
          />
        )}
      </main>
    </div>
  );
}
