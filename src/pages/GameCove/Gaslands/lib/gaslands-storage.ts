import type { Catalog, CatalogItem, GarageData, GarageExport, Owner, PerkClass, PerkEntry, Team, Vehicle } from '../../../../types/gaslands-types';

export const storageKeys = {
  garage: 'gaslands.garage',
  driver: 'gaslands.driver',
  shownOwners: 'gaslands.shownOwners',
  /** From before each owner could be switched on and off. */
  oldShowAll: 'gaslands.showAll',
  showHomebrew: 'gaslands.showHomebrew',
  play: (teamId: string) => `gaslands.play.${teamId}`,
};

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked or full: the change still applies until the page closes
  }
}

export function removeKey(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    // nothing to clean up
  }
}

/** Splits comma-separated text into descriptors, dropping blanks and repeats. */
export function parseDescriptors(text: string): string[] {
  return [...new Set(text.split(',').map(d => d.trim()).filter(Boolean))];
}

export const emptyGarage = (): GarageData => ({ vehicles: [], teams: [], catalog: {} });

/** How homebrew perks were saved when they lived among the catalog items. */
type OldPerk = Omit<CatalogItem, 'kind'> & { kind: 'perk'; perkClass?: PerkClass };

/** Moves perks saved as catalog items into the perk list. */
function upgradeCatalog(catalog: Partial<Catalog> = {}): Partial<Catalog> {
  const saved = (catalog.items ?? []) as (CatalogItem | OldPerk)[];
  const isOldPerk = (i: CatalogItem | OldPerk): i is OldPerk => i.kind === 'perk';
  const oldPerks = saved.filter(isOldPerk);
  if (!oldPerks.length) return catalog;
  const moved: PerkEntry[] = oldPerks.map(p => ({
    id: p.id,
    name: p.name,
    cost: p.cost,
    description: p.note ?? '',
    class: p.perkClass,
  }));
  return {
    ...catalog,
    items: saved.filter((i): i is CatalogItem => !isOldPerk(i)),
    perks: [...(catalog.perks ?? []), ...moved],
  };
}

/** How teams were saved when they listed the vehicles in the pits instead of the ones on the starting line. */
type OldTeam = Omit<Team, 'lineIds'> & { lineIds?: undefined; pitIds?: string[] };

function upgradeTeam(team: Team | OldTeam): Team {
  if (team.lineIds) return team;
  const { pitIds = [], ...rest } = team;
  return { ...rest, lineIds: team.vehicleIds.filter(id => !pitIds.includes(id)) };
}

/** How vehicles were saved when the livery was one piece of text. */
type OldVehicle = Omit<Vehicle, 'livery'> & { livery: string };

function upgradeVehicle(vehicle: Vehicle | OldVehicle): Vehicle {
  if (typeof vehicle.livery !== 'string') return vehicle as Vehicle;
  const livery = parseDescriptors(vehicle.livery);
  return { ...vehicle, livery: livery.length ? livery : undefined };
}

/** Everything saved on this device. */
export function readGarage(): GarageData {
  const saved = { ...emptyGarage(), ...readJSON<Partial<GarageData>>(storageKeys.garage, {}) };
  return { ...saved, vehicles: saved.vehicles.map(upgradeVehicle), teams: saved.teams.map(upgradeTeam), catalog: upgradeCatalog(saved.catalog) };
}

export function toExport(data: GarageData, exportedBy?: Owner): GarageExport {
  return { format: 'gaslands-garage', version: 1, exportedAt: new Date().toISOString(), exportedBy, ...data };
}

/** Accepts an export (or a bare GarageData) and throws a readable error for anything else. */
export function parseImport(text: string): GarageData {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("That isn't valid JSON. Paste the whole export, braces included.");
  }
  if (!parsed || typeof parsed !== 'object') throw new Error('Expected an exported garage object.');
  const data = parsed as Partial<GarageData>;
  if (!Array.isArray(data.vehicles) || !Array.isArray(data.teams)) {
    throw new Error('No vehicles or teams found. Is this a Gaslands garage export?');
  }
  return { vehicles: data.vehicles.map(upgradeVehicle), teams: data.teams.map(upgradeTeam), catalog: upgradeCatalog(data.catalog) };
}

export function downloadText(filename: string, text: string, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
