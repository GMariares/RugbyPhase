import { LOADS, LOAD_LABEL } from '../lib/types';
import './LoadKey.css';

/** An instrument annotates its scales. Wherever the load ramp appears
 *  without per-block chips to name it, this names it. */
export function LoadKey({ label = 'Load' }: { label?: string }) {
  return (
    <div className="loadKey">
      <span className="vh">{label} key:</span>
      {LOADS.map((load) => (
        <span className="loadKey__item" key={load}>
          <span className="loadKey__swatch hatch" data-load={load} aria-hidden="true" />
          <span className="loadKey__label">{LOAD_LABEL[load]}</span>
        </span>
      ))}
    </div>
  );
}
