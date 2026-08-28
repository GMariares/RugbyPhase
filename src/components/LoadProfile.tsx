import type { Session } from '../lib/types';
import { sessionMinutes } from '../lib/time';
import './LoadProfile.css';

const HEIGHT: Record<string, string> = {
  low: '34%',
  moderate: '66%',
  high: '100%',
};

/** The session's shape in one strip: segment width is minutes, segment
 *  height and hatch are load. Reused at every scale — rail, index row. */
export function LoadProfile({
  session,
  height = 26,
  interactive = false,
  onPick,
}: {
  session: Session;
  height?: number;
  interactive?: boolean;
  onPick?: (blockId: string) => void;
}) {
  const total = sessionMinutes(session);
  const span = Math.max(total, session.budgetMinutes);

  if (total === 0) {
    return (
      <div className="profile profile--empty" style={{ height }} aria-hidden="true">
        <span className="profile__baseline" />
      </div>
    );
  }

  return (
    <div className="profile" style={{ height }}>
      <span className="profile__baseline" />
      <div className="profile__track" style={{ width: `${(total / span) * 100}%` }}>
        {session.zones.map((zone) => (
          <div
            key={zone.id}
            className="profile__zone"
            style={{
              flexGrow: zone.blocks.reduce((sum, block) => sum + block.minutes, 0),
            }}
          >
            {zone.blocks.map((block) =>
              interactive ? (
                <button
                  type="button"
                  key={block.id}
                  className="profile__seg hatch"
                  data-load={block.load}
                  style={{ flexGrow: block.minutes, height: HEIGHT[block.load] }}
                  onClick={() => onPick?.(block.id)}
                  title={`${block.name} — ${block.minutes}m`}
                >
                  <span className="vh">
                    {block.name}, {block.minutes} minutes
                  </span>
                </button>
              ) : (
                <span
                  key={block.id}
                  className="profile__seg hatch"
                  data-load={block.load}
                  style={{ flexGrow: block.minutes, height: HEIGHT[block.load] }}
                />
              ),
            )}
          </div>
        ))}
      </div>
      {total > session.budgetMinutes && (
        <span
          className="profile__limit"
          style={{ left: `${(session.budgetMinutes / span) * 100}%` }}
        />
      )}
    </div>
  );
}
