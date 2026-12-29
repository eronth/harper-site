import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGripVertical } from '@fortawesome/free-solid-svg-icons';
import type { Vehicle } from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { vehicleStats } from '../lib/gaslands-rules';
import { startVehicleDrag } from '../lib/use-team-drop';
import { OwnerBadge } from './bits';

/** One-line draggable vehicle for the motor pool rack. */
export default function VehicleChip({ vehicle }: { vehicle: Vehicle }) {
  const { catalog } = useGarage();
  const stats = vehicleStats(vehicle, catalog);
  return (
    <div className="gl-chip-vehicle" draggable onDragStart={e => startVehicleDrag(e, vehicle.id)}>
      <FontAwesomeIcon icon={faGripVertical} className="gl-grip" />
      <span className="gl-chip-name">{vehicle.name}</span>
      <span className="gl-chip-meta">{stats.type?.name}{stats.sponsor ? ` · ${stats.sponsor.name}` : ''}</span>
      <span className="gl-chip-cans">{stats.cost}</span>
      <OwnerBadge owner={vehicle.owner} short />
    </div>
  );
}
