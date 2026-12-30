import { useLayoutEffect, useRef, useState } from 'react';
import type { TeamStyle, Vehicle } from '../../../../types/gaslands-types';
import { layoutCards } from '../lib/card-layout';

interface CardGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  vehicles: Vehicle[];
  placements?: TeamStyle['placements'];
  /** Outlines the gaps, for while they're being edited. */
  showGaps?: boolean;
  /** Shown when there are no vehicles. */
  empty: React.ReactNode;
  children: (vehicle: Vehicle, index: number) => React.ReactNode;
}

/** A grid of vehicle cards that follows the team's placements, or just fills up left to right without any. */
export default function CardGrid({ vehicles, placements, showGaps, empty, children, className = '', ...rest }: CardGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const arranged = !!placements && vehicles.length > 0;

  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid || !arranged) return;
    const measure = () => setWidth(grid.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [arranged]);

  const layout = arranged ? layoutCards(vehicles.map(v => v.id), placements, width) : null;
  const place = (cell?: { row: number; column: number; span: number }): React.CSSProperties | undefined =>
    cell && { gridRow: cell.row, gridColumn: `${cell.column} / span ${cell.span}` };

  return (
    <>
      {showGaps && layout?.gapsDropped && (
        <p className="gl-hint">A row with gaps is too wide for this screen, so it wraps without them. End a row sooner to shorten it.</p>
      )}
      <div
        {...rest}
        ref={ref}
        className={`${className} ${layout ? 'gl-arranged' : ''}`}
        style={layout ? { '--half-columns': layout.columns * 2 } as React.CSSProperties : undefined}
      >
        {vehicles.map((v, i) => (
          <div key={v.id} className="gl-card-cell" style={place(layout?.cells.find(c => c.id === v.id))}>{children(v, i)}</div>
        ))}
        {showGaps && layout?.cells.filter(c => !c.id).map(c => (
          <div key={`gap-${c.row}-${c.column}`} className="gl-gap" style={place(c)} aria-hidden>Gap</div>
        ))}
        {!vehicles.length && empty}
      </div>
    </>
  );
}
