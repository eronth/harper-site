import type { GarageData, Vehicle, VehicleItem } from '../../types/gaslands-types';

/** A build line as written by hand: just a catalog id, or an object when something is changed for this car. */
export type ItemEntry = string | (Omit<VehicleItem, 'uid'> & { uid?: string });

/** Puts a weapon on a turret: turretMounted('machine-gun'). Its name and tripled cost are worked out from the weapon. */
export function turretMounted(weapon: ItemEntry): ItemEntry {
  return { ...(typeof weapon === 'string' ? { catalogId: weapon } : weapon), turret: true };
}

export type VehicleEntry = Omit<Vehicle, 'items'> & { items: ItemEntry[] };

export interface GarageEntry extends Omit<GarageData, 'vehicles'> {
  vehicles: VehicleEntry[];
}

/**
 * Gives each line a uid based on its catalog id ("rockets", then "rockets-2" for a second one).
 * They have to come out the same on every load, since play mode saves spent ammo by uid.
 */
function withUids(entries: ItemEntry[]): VehicleItem[] {
  const seen = new Map<string, number>();
  return entries.map(entry => {
    const line = typeof entry === 'string' ? { catalogId: entry } : entry;
    const count = (seen.get(line.catalogId) ?? 0) + 1;
    seen.set(line.catalogId, count);
    return { ...line, uid: line.uid ?? (count === 1 ? line.catalogId : `${line.catalogId}-${count}`) };
  });
}

/** Fills in the ids a hand-written garage leaves out. */
export function defineGarage(garage: GarageEntry): GarageData {
  return { ...garage, vehicles: garage.vehicles.map(v => ({ ...v, items: withUids(v.items) })) };
}

/** The reverse of defineGarage: drops uids, and shortens lines with nothing changed to their catalog id. */
export function toGarageEntry(garage: GarageData): GarageEntry {
  const shorten = (line: VehicleItem): ItemEntry => {
    const entry: ItemEntry = { ...line, uid: undefined };
    const changed = Object.entries(entry).some(([key, value]) => key !== 'catalogId' && value !== undefined);
    return changed ? entry : line.catalogId;
  };
  return { ...garage, vehicles: garage.vehicles.map(v => ({ ...v, items: v.items.map(shorten) })) };
}
