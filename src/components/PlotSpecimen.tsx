import './PlotSpecimen.css';

/* A still of the plot, drawn to the same scale rule as the real one, so the
   first-run screen shows the mechanism instead of describing it. Not
   interactive, and never mistaken for stored content. */

const PPM = 5;

const ZONES = [
  {
    name: 'Warm-up',
    blocks: [
      { name: 'Movement prep', minutes: 10, load: 'low' },
      { name: 'Grid handling', minutes: 10, load: 'low' },
    ],
  },
  {
    name: 'Skills',
    blocks: [
      { name: 'Tackle technique', minutes: 15, load: 'moderate' },
      { name: 'Decision grids', minutes: 15, load: 'moderate' },
    ],
  },
  {
    name: 'Units',
    blocks: [{ name: 'Breakdown', minutes: 15, load: 'high' }],
  },
  {
    name: 'Team',
    blocks: [
      { name: 'Opposed phase play', minutes: 20, load: 'high' },
      { name: 'Cool-down', minutes: 5, load: 'low' },
    ],
  },
];

function layOut() {
  let cursor = 0;
  const laid = ZONES.map((zone) => {
    const start = cursor;
    const blocks = zone.blocks.map((block) => {
      const offset = cursor;
      cursor += block.minutes;
      return { ...block, offset };
    });
    return { ...zone, offset: start, minutes: cursor - start, blocks };
  });
  return { laid, total: cursor };
}

const { laid, total } = layOut();

const TICKS: number[] = [];
for (let minute = 0; minute < total; minute += 15) TICKS.push(minute);

export function PlotSpecimen() {
  const ticks = TICKS;

  return (
    <figure className="specimen" aria-hidden="true">
      <div className="specimen__frame" style={{ height: total * PPM }}>
        <div className="specimen__axis">
          {ticks.map((minute) => (
            <span
              key={minute}
              className="specimen__tick fig"
              style={{ top: minute * PPM }}
            >
              {`${19 + Math.floor(minute / 60)}:${String(minute % 60).padStart(2, '0')}`}
            </span>
          ))}
        </div>

        <div className="specimen__zones">
          {laid.map((zone) => (
            <span
              key={zone.name}
              className="specimen__zone stencil"
              style={{ top: zone.offset * PPM, height: zone.minutes * PPM }}
            >
              {zone.name}
            </span>
          ))}
        </div>

        <div className="specimen__field graph">
          {laid.flatMap((zone) =>
            zone.blocks.map((block) => (
              <span
                key={`${zone.name}-${block.name}`}
                className="specimen__block hatch"
                data-load={block.load}
                style={{ top: block.offset * PPM, height: block.minutes * PPM }}
              >
                <span className="specimen__name">{block.name}</span>
                <span className="specimen__mins fig">{block.minutes}m</span>
              </span>
            )),
          )}
        </div>
      </div>
      <figcaption className="specimen__caption meta">
        90 minutes, drawn to scale — the tall blocks are the long ones
      </figcaption>
    </figure>
  );
}
