import { Link, useParams } from 'react-router-dom';
import { useSession } from '../lib/store';
import { LOAD_LABEL } from '../lib/types';
import {
  clockAt,
  formatDate,
  formatDuration,
  resolveSchedule,
  sessionMinutes,
} from '../lib/time';
import { Icon } from '../components/Icon';
import './Plan.css';

/** The sheet you take to the pitch. Same system as the builder, printed:
 *  dark ink on bone so it survives direct sunlight, and figures big enough
 *  to read at arm's length with a ball under the other one. */
export function Plan() {
  const { id } = useParams();
  const session = useSession(id);

  if (!session) {
    return (
      <div className="sheet">
        <div className="sheet__inner">
          <h1 className="sheet__title">Session not found</h1>
          <Link className="sheetBtn" to="/">
            Back to sessions
          </Link>
        </div>
      </div>
    );
  }

  const total = sessionMinutes(session);

  /* Resolve every clock offset up front so the markup stays a pure read. */
  const zones = resolveSchedule(session);

  return (
    <div className="sheet">
      <div className="sheet__bar">
        <Link className="sheetBtn" to={`/session/${session.id}`}>
          <Icon name="back" size={15} />
          Edit plan
        </Link>
        <span className="spacer" />
        <button type="button" className="sheetBtn" onClick={() => window.print()}>
          <Icon name="sheet" size={15} />
          Print
        </button>
      </div>

      <article className="sheet__inner">
        <header className="sheet__head">
          <h1 className="sheet__title">{session.name}</h1>
          <dl className="sheet__facts">
            <div>
              <dt>Date</dt>
              <dd className="fig">{formatDate(session.date)}</dd>
            </div>
            {session.startTime && (
              <div>
                <dt>Start</dt>
                <dd className="fig">{session.startTime}</dd>
              </div>
            )}
            <div>
              <dt>Runs</dt>
              <dd className="fig">{formatDuration(total)}</dd>
            </div>
            {session.startTime && (
              <div>
                <dt>Finish</dt>
                <dd className="fig">{clockAt(session, total)}</dd>
              </div>
            )}
          </dl>
          {session.example && <p className="sheet__flag">Example session</p>}
        </header>

        {total === 0 && (
          <p className="sheet__empty">
            Nothing is planned yet. Add drills in the builder and they appear here.
          </p>
        )}

        {zones.map(({ zone, start: zoneStart, minutes, blocks }) => {
          if (blocks.length === 0) return null;
          return (
            <section className="sheetZone" key={zone.id}>
              <div className="sheetZone__head">
                <h2 className="stencil sheetZone__name">{zone.name}</h2>
                <span className="fig sheetZone__span">
                  {clockAt(session, zoneStart) ?? `${zoneStart}m`}
                  <span className="sheetZone__dash">–</span>
                  {clockAt(session, zoneStart + minutes) ?? `${zoneStart + minutes}m`}
                </span>
                <span className="fig sheetZone__mins">{formatDuration(minutes)}</span>
              </div>

              <ol className="sheetZone__list">
                {blocks.map(({ block, at }) => {
                  return (
                    <li className="sheetRow" key={block.id}>
                      <span className="fig sheetRow__clock">
                        {clockAt(session, at) ?? `${at}m`}
                      </span>
                      <span
                        className="sheetRow__mark hatch"
                        data-load={block.load}
                        aria-hidden="true"
                      />
                      <span className="sheetRow__body">
                        <span className="sheetRow__name">{block.name}</span>
                        {block.note && (
                          <span className="sheetRow__note">{block.note}</span>
                        )}
                      </span>
                      <span className="sheetRow__side">
                        <span className="fig sheetRow__mins">{block.minutes}m</span>
                        <span className="sheetRow__load" data-load={block.load}>
                          {LOAD_LABEL[block.load]}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}

        <footer className="sheet__foot">
          <span className="fig">{formatDuration(total)} total</span>
          <span className="fig">
            limit {formatDuration(session.budgetMinutes)}
            {total > session.budgetMinutes
              ? ` · ${formatDuration(total - session.budgetMinutes)} over`
              : ''}
          </span>
        </footer>
      </article>
    </div>
  );
}
