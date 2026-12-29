import { useState } from 'react';
import type { Team, TeamSlot } from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { addToTeam, setTeamSlot, slotOf } from './gaslands-rules';

/** dataTransfer type a dragged vehicle card or chip carries its id in. */
export const vehicleDragType = 'application/x-gaslands-vehicle';

export function startVehicleDrag(e: React.DragEvent, vehicleId: string) {
  e.dataTransfer.setData(vehicleDragType, vehicleId);
  e.dataTransfer.effectAllowed = 'copy';
}

export function useTeamDrop(team: Team, onProblem: (message: string) => void, slot: TeamSlot = 'line') {
  const { vehicles, catalog, saveTeam } = useGarage();
  const [over, setOver] = useState(false);
  return {
    over,
    handlers: {
      onDragOver: (e: React.DragEvent) => {
        if (!e.dataTransfer.types.includes(vehicleDragType)) return;
        e.preventDefault();
        e.stopPropagation();
        setOver(true);
      },
      onDragLeave: () => setOver(false),
      onDrop: (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setOver(false);
        const vehicle = vehicles.find(v => v.id === e.dataTransfer.getData(vehicleDragType));
        if (!vehicle) return;
        const current = slotOf(team, vehicle.id);
        if (current) {
          if (current !== slot) saveTeam(setTeamSlot(team, vehicle.id, slot));
          return;
        }
        const joined = addToTeam(team, vehicle, catalog, slot);
        if ('team' in joined) saveTeam(joined.team);
        else onProblem(`${vehicle.name} can't join ${team.name}: ${joined.problem}`);
      },
    },
  };
}
