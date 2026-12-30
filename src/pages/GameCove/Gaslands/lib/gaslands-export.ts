import type { Catalog, GarageData, Team, Vehicle } from '../../../../types/gaslands-types';
import { toGarageEntry } from '../../../../data/gaslands/define-garage';

/**
 * Teams and vehicles plus the device-only catalog entries they lean on, so whoever
 * imports them sees the same cars. Rulebook and shared entries are already in the project.
 */
export function bundleGarage(teams: Team[], vehicles: Vehicle[], localCatalog: Partial<Catalog>, extraVehicles: Vehicle[] = []): GarageData {
  const teamVehicleIds = new Set(teams.flatMap(t => t.vehicleIds));
  const picked = [...vehicles.filter(v => teamVehicleIds.has(v.id)), ...extraVehicles.filter(v => !teamVehicleIds.has(v.id))];

  const itemIds = new Set(picked.flatMap(v => v.items.map(i => i.catalogId)));
  const typeIds = new Set(picked.map(v => v.typeId));
  const sponsorIds = new Set([...picked.map(v => v.sponsorId), ...teams.map(t => t.sponsorId)].filter(Boolean));

  const catalog: Partial<Catalog> = {};
  const items = localCatalog.items?.filter(i => itemIds.has(i.id));
  const perks = localCatalog.perks?.filter(p => itemIds.has(p.id));
  const vehicleTypes = localCatalog.vehicleTypes?.filter(t => typeIds.has(t.id));
  const sponsors = localCatalog.sponsors?.filter(s => sponsorIds.has(s.id));
  if (items?.length) catalog.items = items;
  if (perks?.length) catalog.perks = perks;
  if (vehicleTypes?.length) catalog.vehicleTypes = vehicleTypes;
  if (sponsors?.length) catalog.sponsors = sponsors;

  return { teams, vehicles: picked, catalog };
}

export function exportFilename(label: string) {
  const day = new Date().toISOString().slice(0, 10);
  return `gaslands-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${day}.json`;
}

/** The whole shared garage file, ready to paste over src/data/gaslands/gaslands-shared-garage.ts. */
export function sharedGarageSource(data: GarageData) {
  return `import { defineGarage } from './define-garage';

/*
 * The shared garage: vehicles, teams and homebrew catalog entries everyone sees.
 *
 * To add someone's builds: import their export on the builder's Share tab, then
 * use "Generate shared garage file" there and paste the result over this file.
 * Exports are plain JSON, so pasting entries into these arrays by hand works too.
 *
 * A vehicle's items are catalog ids. To change something for that car, write an object:
 *   items: ['machine-gun', { catalogId: 'rockets', ammo: 4 }]
 * To put a weapon on a turret, which triples its cost:
 *   items: [{ catalogId: 'machine-gun', turret: true }]
 *
 * livery says which model car it is, roles say what the build is meant to do:
 *   livery: ['Red'], roles: ['Durable']
 */

export const sharedGarage = defineGarage(${JSON.stringify(toGarageEntry(data), null, 2)});
`;
}
