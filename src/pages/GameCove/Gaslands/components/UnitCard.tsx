import type { Vehicle } from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { vehicleStats } from '../lib/gaslands-rules';
import { startVehicleDrag } from '../lib/use-team-drop';
import { KindIcon, OriginBadge, OwnerBadge, Warnings } from './bits';

interface HullPipsProps {
  hull: number;
  damage?: number;
  /** When given, pips become buttons: tapping pip n sets damage to n (tapping the last damaged pip undoes it). */
  onSetDamage?: (damage: number) => void;
}

/** Hull always takes two rows so cards line up; past 20 boxes the rows get longer instead. */
const hullRowLength = (hull: number) => Math.max(10, Math.ceil(hull / 2));

export function HullPips({ hull, damage = 0, onSetDamage }: HullPipsProps) {
  const pips = Array.from({ length: hull }, (_, i) => i + 1);
  return (
    <div
      className={`gl-hull ${onSetDamage ? 'gl-hull-interactive' : ''}`}
      style={{ '--hull-row': hullRowLength(hull) } as React.CSSProperties}
      role={onSetDamage ? 'group' : 'img'}
      aria-label={`Hull ${hull - damage} of ${hull}`}
    >
      {pips.map(n => {
        const hit = n <= damage;
        return onSetDamage ? (
          <button
            key={n}
            type="button"
            className={`gl-pip ${hit ? 'gl-pip-hit' : ''}`}
            aria-label={`Set damage to ${n === damage ? n - 1 : n}`}
            onClick={() => onSetDamage(n === damage ? n - 1 : n)}
          />
        ) : (
          <span key={n} className={`gl-pip ${hit ? 'gl-pip-hit' : ''}`} />
        );
      })}
    </div>
  );
}

interface UnitCardProps {
  vehicle: Vehicle;
  teamSponsorId?: string | null;
  showOrigin?: boolean;
  draggable?: boolean;
  children?: React.ReactNode;
}

export default function UnitCard({ vehicle, teamSponsorId, showOrigin, draggable, children }: UnitCardProps) {
  const { catalog, vehicleOrigin } = useGarage();
  const stats = vehicleStats(vehicle, catalog, teamSponsorId);
  // The shared garage has some left blank, to be filled in later
  const livery = vehicle.livery?.filter(Boolean) ?? [];
  const roles = vehicle.roles?.filter(Boolean) ?? [];

  return (
    <article
      className="gl-unit"
      draggable={draggable}
      onDragStart={draggable ? e => startVehicleDrag(e, vehicle.id) : undefined}
    >
      <header className="gl-unit-title">
        <div className="gl-unit-names">
          <h3>{vehicle.name}</h3>
          {(livery.length > 0 || roles.length > 0) && (
            <div className="gl-unit-descriptors">
              {livery.length > 0 && <span>{livery.join(' · ')}</span>}
              {roles.map(r => <span key={r} className="gl-tag">{r}</span>)}
            </div>
          )}
        </div>
        <OwnerBadge owner={vehicle.owner} short />
        <div className="gl-unit-cans">{stats.cost} <small>cans</small></div>
      </header>

      <div className="gl-unit-body">
        <div className="gl-unit-side">
          <div className="gl-unit-type">{stats.type?.name ?? 'Unknown type'}</div>
          <div className="gl-unit-sponsor">{stats.sponsor?.name ?? 'No sponsor'}</div>
          <div className="gl-unit-hull">
            <div className="gl-unit-hull-count"><span>Hull</span> <strong>{stats.hull}</strong></div>
            <HullPips hull={stats.hull} />
          </div>
          <div className="gl-unit-weight">{stats.type?.weight ?? ''}</div>
        </div>
        <dl className="gl-unit-stats">
          <div><dt>Crew</dt><dd>{stats.crew}</dd></div>
          <div className={stats.slotsUsed > stats.slotsMax ? 'gl-over' : ''}><dt>Slots</dt><dd>{stats.slotsUsed}/{stats.slotsMax}</dd></div>
          <div><dt>Max Gear</dt><dd>{stats.maxGear}</dd></div>
          <div><dt>Handling</dt><dd>{stats.handling}</dd></div>
        </dl>
      </div>

      <div className="gl-unit-section-label">Skills / Equipment</div>
      <ul className="gl-unit-items">
        {stats.type?.specials?.map(s => (
          <li key={`special-${s}`}><KindIcon kind="special" /> {s}</li>
        ))}
        {stats.lines.map(l => (
          <li key={l.line.uid} className={l.missing ? 'gl-missing' : ''}>
            <KindIcon kind={l.kind} /> {l.name}
            {l.ammo !== undefined && <span className="gl-ammo-tag">a:{l.ammo}</span>}
          </li>
        ))}
        {!stats.type?.specials?.length && !stats.lines.length && <li className="gl-empty">Nothing bolted on yet</li>}
      </ul>

      <Warnings warnings={stats.warnings} />
      <Warnings warnings={stats.cautions} soft />

      {(showOrigin || children) && (
        <footer className="gl-unit-footer">
          {showOrigin && <OriginBadge origin={vehicleOrigin(vehicle.id)} />}
          <div className="gl-unit-actions">{children}</div>
        </footer>
      )}
    </article>
  );
}
