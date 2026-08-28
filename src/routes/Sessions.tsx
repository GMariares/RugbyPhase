import { Link, useNavigate } from 'react-router-dom';
import {
  clearExamples,
  createSession,
  deleteSession,
  duplicateSession,
  hasExamples,
  loadExamples,
  useDB,
} from '../lib/store';
import { formatDate, formatDuration, sessionMinutes } from '../lib/time';
import { LoadProfile } from '../components/LoadProfile';
import { Icon } from '../components/Icon';
import { PlotSpecimen } from '../components/PlotSpecimen';
import { LoadKey } from '../components/LoadKey';
import './Sessions.css';

export function Sessions() {
  const db = useDB();
  const navigate = useNavigate();

  const sessions = [...db.sessions].sort((a, b) => b.date.localeCompare(a.date));

  const start = () => {
    const session = createSession();
    navigate(`/session/${session.id}`);
  };

  return (
    <div className="app">
      <header className="rail">
        <Link className="rail__brand" to="/">
          Rugby<span>Phase</span>
        </Link>
        <span className="meta">Training sessions, plotted</span>
        <span className="spacer" />
        <Link className="btn" to="/drills">
          <Icon name="library" size={15} />
          Drill library
        </Link>
        <button type="button" className="btn btn--signal" onClick={start}>
          <Icon name="plus" size={15} />
          New session
        </button>
      </header>

      <main className="index">
        {sessions.length === 0 ? (
          <div className="firstRun">
            <div className="firstRun__copy">
            <h1 className="firstRun__title">
              A session is a shape before it is a list.
            </h1>
            <p className="firstRun__lede">
              Lay out warm-up, skills, units and team run on a real time axis. Every
              drill is drawn to the minutes it takes, so you can see where the load
              sits and whether the plan fits the session you actually have.
            </p>
            <div className="firstRun__actions">
              <button type="button" className="btn btn--signal" onClick={start}>
                <Icon name="plus" size={15} />
                Plan a session
              </button>
              <button type="button" className="btn" onClick={loadExamples}>
                Load an example week
              </button>
            </div>
            <p className="firstRun__note">
              Everything stays in this browser — nothing is uploaded, and there is no
              account. Example content is labelled and can be cleared in one action.
            </p>
            </div>
            <div className="firstRun__demo">
              <PlotSpecimen />
              <LoadKey />
            </div>
          </div>
        ) : (
          <>
            <div className="indexHead">
              <span className="label">When</span>
              <span className="label">Session</span>
              <span className="indexHead__shape">
                <span className="label">Shape</span>
                <LoadKey />
              </span>
              <span className="label indexHead__total">Total</span>
              <span />
            </div>

            <ul className="indexList">
              {sessions.map((session) => {
                const total = sessionMinutes(session);
                const drills = session.zones.reduce(
                  (count, zone) => count + zone.blocks.length,
                  0,
                );
                return (
                  <li key={session.id} className="row">
                    <Link className="row__hit" to={`/session/${session.id}`}>
                      <span className="vh">Open {session.name}</span>
                    </Link>

                    <div className="row__when">
                      <span className="fig row__date">{formatDate(session.date)}</span>
                      {session.startTime && (
                        <span className="fig row__time">{session.startTime}</span>
                      )}
                    </div>

                    <div className="row__main">
                      <span className="row__name">{session.name}</span>
                      <span className="row__meta meta">
                        {session.zones.length} zones · {drills} drills
                        {session.example && (
                          <>
                            {' '}
                            <span className="example-flag">Example</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="row__shape">
                      <LoadProfile session={session} height={26} />
                    </div>

                    <div className="row__total">
                      <span className="fig row__totalValue">{formatDuration(total)}</span>
                      {total > session.budgetMinutes && (
                        <span className="fig row__over">
                          {formatDuration(total - session.budgetMinutes)} over
                        </span>
                      )}
                    </div>

                    <div className="row__tools">
                      <Link
                        className="btn btn--icon btn--bare"
                        to={`/session/${session.id}/plan`}
                        title="Pitch sheet"
                      >
                        <Icon name="sheet" size={15} />
                        <span className="vh">Pitch sheet for {session.name}</span>
                      </Link>
                      <button
                        type="button"
                        className="btn btn--icon btn--bare"
                        title="Duplicate"
                        onClick={() => duplicateSession(session.id)}
                      >
                        <Icon name="copy" size={15} />
                        <span className="vh">Duplicate {session.name}</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--icon btn--bare btn--danger"
                        title="Delete"
                        onClick={() => deleteSession(session.id)}
                      >
                        <Icon name="trash" size={15} />
                        <span className="vh">Delete {session.name}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            {hasExamples(db) && (
              <div className="indexFoot">
                <p className="hint">
                  Some of this is example content, written to show the plot at work.
                </p>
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
