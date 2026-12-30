import type {
  CardPlacement, Catalog, CatalogItem, LineKind, PerkEntry, Sponsor, Team, TeamSlot, Vehicle, VehicleItem, VehicleType,
} from '../../../../types/gaslands-types';

export interface ResolvedItem {
  line: VehicleItem;
  /** The catalog entry behind the line: one of these, or neither when it's missing. */
  item?: CatalogItem;
  perk?: PerkEntry;
  /** No such catalog entry (deleted homebrew, typo in data). */
  missing: boolean;
  kind: LineKind;
  name: string;
  cost: number;
  slots: number;
  ammo?: number;
}

export interface VehicleStats {
  type?: VehicleType;
  sponsor?: Sponsor;
  hull: number;
  handling: number;
  maxGear: number;
  crew: number;
  slotsUsed: number;
  slotsMax: number;
  cost: number;
  lines: ResolvedItem[];
  /** Broken rules. */
  warnings: string[];
  /** Legal, but worth a second look. Not counted in the team's warnings. */
  cautions: string[];
}

export interface TeamStats {
  sponsor?: Sponsor;
  vehicles: Vehicle[];
  pitted: Vehicle[];
  cost: number;
  warnings: string[];
}

export function findSponsor(catalog: Catalog, id: string | null | undefined) {
  return id ? catalog.sponsors.find(s => s.id === id) : undefined;
}

/** The one sponsor whose vehicles may buy the item, or undefined when anyone may. */
export function exclusiveSponsorId(item: CatalogItem) {
  return item.sponsorId ?? (item.mishkinOnly ? 'mishkin' : undefined);
}

export function slotsText(slots: number) {
  const count = Math.abs(slots);
  return `${slots < 0 ? 'adds ' : ''}${count} slot${count === 1 ? '' : 's'}`;
}

const modifier = (label: string, value?: number) => !!value && `${label} ${value > 0 ? '+' : ''}${value}`;

export const specialRules = (i: CatalogItem) => [
  i.ammo !== undefined && `Ammo ${i.ammo}`,
  modifier('Hull', i.hullMod),
  modifier('Handling', i.handlingMod),
  modifier('Max gear', i.gearMod),
  modifier('Crew', i.crewMod),
  i.crewFired && 'Crew fired',
  i.electrical && 'Electrical',
  i.onlyWeights && `${i.onlyWeights.join(' or ')} only`,
].filter(Boolean).join(', ');

/** An item's cost and build slots after the sponsor's discounts and the item's own limits. */
export function printedPrice(item: CatalogItem, sponsor?: Sponsor, type?: VehicleType) {
  const special = sponsor?.rules?.itemOverrides?.[item.id];
  const override = !special?.onlyWeights || (type && special.onlyWeights.includes(type.weight)) ? special : undefined;
  let cost = override?.cost ?? item.cost;
  if (type && item.minVehicleCost !== undefined) cost = Math.max(cost, Math.min(0, item.minVehicleCost - type.cost));
  return { cost, slots: override?.slots ?? (type && item.slotsByType?.[type.id]) ?? item.slots };
}

/** Catalog id of the Turret Mounting upgrade. Builds set `turret` on the weapon's line instead of adding this. */
export const turretMountingId = 'turret-mounting';
const turretCostMultiplier = 3;

/** Crew-fired weapons already shoot all round and dropped ones don't aim, so neither goes on a turret. */
export const canMountOnTurret = (item?: CatalogItem) =>
  item?.kind === 'weapon' && !item.crewFired && item.range !== 'dropped';

export function resolveItem(catalog: Catalog, line: VehicleItem, sponsor?: Sponsor, type?: VehicleType): ResolvedItem {
  const item = catalog.items.find(i => i.id === line.catalogId);
  const perk = item ? undefined : catalog.perks.find(p => p.id === line.catalogId);
  const entry = item ?? perk;
  const price = item ? printedPrice(item, sponsor, type) : { cost: perk?.cost ?? 0, slots: 0 };
  const name = entry?.name ?? `Missing: ${line.catalogId}`;
  let ammo = line.ammo ?? item?.ammo;
  // Sponsor ammo rewrites apply to printed ammo, not a value typed in for this car
  if (line.ammo === undefined && ammo !== undefined && sponsor?.rules?.ammoMap?.[ammo] !== undefined) {
    ammo = sponsor.rules.ammoMap[ammo];
  }
  return {
    line,
    item,
    perk,
    missing: !entry,
    kind: perk ? 'perk' : item?.kind ?? 'upgrade',
    name: line.turret ? `Turret Mounted ${name}` : name,
    cost: line.cost ?? price.cost * (line.turret ? turretCostMultiplier : 1),
    slots: line.slots ?? price.slots,
    ammo,
  };
}

/**
 * Totals and rule checks for one vehicle. A vehicle with no sponsor of its own
 * takes the team's, so pass teamSponsorId when showing it inside a team.
 */
export function vehicleStats(vehicle: Vehicle, catalog: Catalog, teamSponsorId?: string | null): VehicleStats {
  const type = catalog.vehicleTypes.find(t => t.id === vehicle.typeId);
  const sponsor = findSponsor(catalog, vehicle.sponsorId ?? teamSponsorId);
  const lines = vehicle.items.map(line => resolveItem(catalog, line, sponsor, type));
  const sum = (pick: (i: CatalogItem) => number | undefined) =>
    lines.reduce((total, l) => total + (l.item ? pick(l.item) ?? 0 : 0), 0);

  const stats: VehicleStats = {
    sponsor, type, lines,
    hull: (type?.hull ?? 0) + sum(i => i.hullMod),
    handling: (type?.handling ?? 0) + sum(i => i.handlingMod) + (type && sponsor?.rules?.handlingMod || 0),
    maxGear: (type?.maxGear ?? 0) + sum(i => i.gearMod) + (type && sponsor?.rules?.gearMod || 0),
    crew: (type?.crew ?? 0) + sum(i => i.crewMod),
    slotsUsed: lines.reduce((total, l) => total + Math.max(0, l.slots), 0),
    slotsMax: (type?.slots ?? 0) + lines.reduce((total, l) => total + Math.max(0, -l.slots), 0),
    cost: (type?.cost ?? 0) + lines.reduce((total, l) => total + l.cost, 0),
    warnings: [],
    cautions: [],
  };

  const warn = (message: string) => stats.warnings.push(message);

  if (!type) warn(`Unknown vehicle type "${vehicle.typeId}".`);
  if (stats.slotsUsed > stats.slotsMax) warn(`Uses ${stats.slotsUsed} build slots of ${stats.slotsMax}.`);

  // Allowed, since a spare can take over when another runs out of ammo
  const crewFired = lines.filter(l => l.item?.crewFired).length;
  if (crewFired > stats.crew) stats.cautions.push(`${crewFired} crew-fired weapons but only ${stats.crew} crew to fire them.`);

  for (const l of lines) {
    if (l.missing) warn(`"${l.line.catalogId}" isn't in the catalog.`);
    if (!l.item) continue;
    if (l.line.turret && !canMountOnTurret(l.item)) warn(`${l.item.name} can't go on a turret.`);
    const onlyFor = exclusiveSponsorId(l.item);
    if (onlyFor && onlyFor !== sponsor?.id) {
      warn(`${l.name} is only for ${findSponsor(catalog, onlyFor)?.name ?? onlyFor} vehicles.`);
    }
    if (sponsor?.rules?.bannedItems?.includes(l.item.id)) warn(`${sponsor.name} can't take ${l.name}.`);
    if (type && l.item.onlyWeights && !l.item.onlyWeights.includes(type.weight)) {
      warn(`${l.name} only fits ${l.item.onlyWeights.join(' or ')} vehicles.`);
    }
  }

  if (type && sponsor) {
    if (sponsor.rules?.bannedWeights?.includes(type.weight)) {
      warn(`${sponsor.name} can't field ${type.weight} vehicles.`);
    }
    if (sponsor.rules?.bannedTypes?.includes(type.id) || (type.restricted && !sponsor.rules?.allowedRestricted?.includes(type.id))) {
      warn(`${sponsor.name} can't field a ${type.name}.`);
    }
    const minHandling = sponsor.rules?.minHandling;
    if (minHandling !== undefined && type.handling < minHandling) {
      warn(`${sponsor.name} needs a base Handling of ${minHandling} or more; ${type.name} has ${type.handling}.`);
    }
  } else if (type?.restricted) {
    warn(`A ${type.name} needs a sponsor that allows it.`);
  }

  const perks = lines.filter(l => l.kind === 'perk');
  if (perks.length && !sponsor) {
    warn('Perks need a sponsor.');
  } else if (sponsor) {
    for (const p of perks) {
      const perkClass = p.perk?.class;
      if (perkClass && !sponsor.perkClasses.includes(perkClass)) {
        warn(`${p.name} is a ${perkClass} perk; ${sponsor.name} offers ${sponsor.perkClasses.join(' and ')}.`);
      }
    }
  }

  return stats;
}

/** Why a vehicle can't join a team, or null if it can. */
export function teamJoinProblem(team: Team, vehicle: Vehicle, catalog: Catalog): string | null {
  if (team.vehicleIds.includes(vehicle.id)) return 'Already on this team.';
  if (team.mixedSponsors || !vehicle.sponsorId) return null;
  if (!team.sponsorId) return null; // the team adopts the vehicle's sponsor
  if (vehicle.sponsorId === team.sponsorId) return null;
  const theirs = findSponsor(catalog, vehicle.sponsorId)?.name ?? vehicle.sponsorId;
  const ours = findSponsor(catalog, team.sponsorId)?.name ?? team.sponsorId;
  return `Sponsored by ${theirs}; this team runs ${ours}. Turn on mixed sponsors to allow it.`;
}

export function slotOf(team: Team, vehicleId: string): TeamSlot | null {
  if (!team.vehicleIds.includes(vehicleId)) return null;
  return team.lineIds.includes(vehicleId) ? 'line' : 'pits';
}

/** Moves a vehicle already on the team between the starting line and the pits. */
export function setTeamSlot(team: Team, vehicleId: string, slot: TeamSlot): Team {
  const lineIds = team.lineIds.filter(id => id !== vehicleId);
  if (slot === 'line') lineIds.push(vehicleId);
  return { ...team, lineIds };
}

/** Takes a vehicle off the team entirely; it stays in the garage. */
export function removeFromTeam(team: Team, vehicleId: string): Team {
  const rest = team.style?.placements?.[vehicleId] ? placeCard(team, vehicleId, null) : team;
  return { ...setTeamSlot(rest, vehicleId, 'pits'), vehicleIds: team.vehicleIds.filter(id => id !== vehicleId) };
}

/** Changes how a vehicle's card is placed, or with null puts it back to normal. */
export function placeCard(team: Team, vehicleId: string, patch: CardPlacement | null): Team {
  const { [vehicleId]: current, ...others } = team.style?.placements ?? {};
  const next = { ...current, ...patch };
  const placements = patch && (next.gapBefore || next.gapAfter || next.endsRow) ? { ...others, [vehicleId]: next } : others;
  return { ...team, style: { ...team.style, placements: Object.keys(placements).length ? placements : undefined } };
}

/** The team with the vehicle added (adopting its sponsor if the team has none), or why it can't join. */
export function addToTeam(team: Team, vehicle: Vehicle, catalog: Catalog, slot: TeamSlot = 'line'): { team: Team } | { problem: string } {
  const problem = teamJoinProblem(team, vehicle, catalog);
  if (problem) return { problem };
  return {
    team: setTeamSlot({
      ...team,
      sponsorId: team.sponsorId ?? (team.mixedSponsors ? null : vehicle.sponsorId),
      vehicleIds: [...team.vehicleIds, vehicle.id],
    }, vehicle.id, slot),
  };
}

/** "Idris's", but "Rusty's Bootleggers'": a longer name ending in s is taken as a plural. */
const possessive = (name: string) => (/\s\S*s$/.test(name) ? `${name}'` : `${name}'s`);

/** What sits above a team's name until someone writes their own. */
export function defaultPretitle(sponsor?: Sponsor | null): string {
  return sponsor ? possessive(sponsor.name) : '';
}

export function teamStats(team: Team, allVehicles: Vehicle[], catalog: Catalog): TeamStats {
  const members = team.vehicleIds
    .map(id => allVehicles.find(v => v.id === id))
    .filter((v): v is Vehicle => !!v);
  const vehicles = members.filter(v => slotOf(team, v.id) === 'line');
  const pitted = members.filter(v => slotOf(team, v.id) === 'pits');
  const sponsor = findSponsor(catalog, team.sponsorId);
  const warnings: string[] = [];
  let cost = 0;

  for (const v of vehicles) {
    const stats = vehicleStats(v, catalog, team.sponsorId);
    cost += stats.cost;
    if (stats.warnings.length) warnings.push(`${v.name}: ${stats.warnings.length} build warning${stats.warnings.length > 1 ? 's' : ''}.`);
  }

  const missing = team.vehicleIds.length - members.length;
  if (missing) warnings.push(`${missing} vehicle${missing > 1 ? 's' : ''} on this team no longer exist${missing > 1 ? '' : 's'}.`);

  if (team.cansLimit && cost > team.cansLimit) warnings.push(`${cost} cans is over the ${team.cansLimit}-can limit.`);

  if (!team.mixedSponsors) {
    const odd = members.filter(v => v.sponsorId && v.sponsorId !== team.sponsorId);
    if (odd.length) warnings.push(`${odd.map(v => v.name).join(', ')} ${odd.length > 1 ? 'have' : 'has'} a different sponsor.`);
  }

  return { sponsor, vehicles, pitted, cost, warnings };
}

export function mergeCatalogs(...parts: Partial<Catalog>[]): Catalog {
  // Later parts win on id clashes, so local edits override shared and built-in entries
  const byId = <T extends { id: string }>(lists: (T[] | undefined)[]) => {
    const map = new Map<string, T>();
    for (const list of lists) for (const entry of list ?? []) map.set(entry.id, entry);
    return [...map.values()];
  };
  return {
    vehicleTypes: byId(parts.map(p => p.vehicleTypes)),
    items: byId(parts.map(p => p.items)),
    perks: byId(parts.map(p => p.perks)),
    sponsors: byId(parts.map(p => p.sponsors)),
    perkClasses: [...new Set(parts.flatMap(p => p.perkClasses ?? []))],
  };
}

export function newId(prefix: string) {
  const random = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID().slice(0, 8)
    : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${random}`;
}

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'entry';
}
