// Gaslands: Refuelled team builder data model.
// Catalog entries describe rules (vehicle types, weapons, upgrades, perks, sponsors).
// Garage entries are what people build out of them (vehicles and teams).

export type Owner = 'nic' | 'leslie' | 'other';
export const owners: Owner[] = ['nic', 'leslie', 'other'];
export const ownerNames: Record<Owner, string> = { nic: 'Nic', leslie: 'Leslie', other: 'Other' };

export type Weight = 'lightweight' | 'middleweight' | 'heavyweight';
export const weights: Weight[] = ['lightweight', 'middleweight', 'heavyweight'];

/** What a catalog item is, which decides how rules treat it. Perks have their own type, PerkEntry. */
export type ItemKind = 'weapon' | 'upgrade' | 'special' | 'sponsor';
export const itemKinds: ItemKind[] = ['weapon', 'upgrade', 'special', 'sponsor'];

/** What a line on a vehicle build is: a catalog item or a perk. Decides its icon and order. */
export type LineKind = ItemKind | 'perk';
export const lineKinds: LineKind[] = ['weapon', 'upgrade', 'perk', 'special', 'sponsor'];
export const lineKindNames: Record<LineKind, string> = {
  weapon: 'Weapon',
  upgrade: 'Upgrade',
  perk: 'Perk',
  special: 'Vehicle Rule',
  sponsor: 'Sponsor Bonus',
};

export type WeaponRange =
  'short' | 'medium' | 'long' | 'double' |
  'large burst' | 'small burst' |
  'dropped' | 'double/dropped' | 'special';

export interface VehicleType {
  id: string;
  name: string;
  weight: Weight;
  hull: number;
  handling: number;
  maxGear: number;
  crew: number;
  slots: number;
  cost: number;
  /** Rules the vehicle comes with, shown on its card (e.g. Pivot, All Terrain). */
  specials?: string[];
  /** Only sponsors that list this type in allowedRestricted may field it. */
  restricted?: boolean;
}

export interface CatalogItem {
  id: string;
  kind: ItemKind;
  name: string;
  cost: number;
  /** Build slots taken. Negative adds slots to the vehicle, e.g. a trailer. */
  slots: number;
  /** Shots before the weapon or upgrade runs dry. Absent = unlimited. */
  ammo?: number;
  attack?: string;
  range?: WeaponRange;
  crewFired?: boolean;
  electrical?: boolean;
  hullMod?: number;
  handlingMod?: number;
  gearMod?: number;
  crewMod?: number;
  note?: string;
  mishkinOnly?: boolean;
  sponsorId?: string;
  onlyWeights?: Weight[];
  slotsByType?: Record<string, number>;
  homebrew?: boolean;
  /** For discounts: the item can't bring the vehicle's own cost below this. */
  minVehicleCost?: number;
}

export interface SponsorRules {
  /** Rewrites a weapon's printed ammo, e.g. { 3: 4 } for "treat Ammo 3 as Ammo 4". */
  ammoMap?: Record<number, number>;
  bannedWeights?: Weight[];
  /** Vehicle type ids this sponsor can't field. */
  bannedTypes?: string[];
  /** Lowest base Handling a vehicle type may have, before upgrades. */
  minHandling?: number;
  /** Restricted vehicle type ids this sponsor may field. */
  allowedRestricted?: string[];
  /** Different printed cost or build slots for ordinary items, by item id. onlyWeights limits it to those vehicles. */
  itemOverrides?: Record<string, { cost?: number; slots?: number; onlyWeights?: Weight[] }>;
  /** Ordinary items this sponsor's vehicles can't take, by item id. */
  bannedItems?: string[];
  /** Changes to every vehicle's stats. */
  handlingMod?: number;
  gearMod?: number;
}

export type PerkClass = 'Aggression' | 'Badass' | 'Built' | 'Daring' | 'Horror' | 'Military' |
  'Precision' | 'Pursuit' | 'Reckless' | 'Speed' | 'Technology' | 'Tuning';
export const perkClasses: PerkClass[] = [
  'Aggression', 'Badass', 'Built', 'Daring', 'Horror', 'Military',
  'Precision', 'Pursuit', 'Reckless', 'Speed', 'Technology', 'Tuning',
];

/** Always the "perk" kind of line, and never takes build slots. */
export interface PerkEntry {
  id: string;
  name: string;
  cost: number;
  description: string;
  /** Absent for the few perks outside any class; those never clash with a sponsor. */
  class?: PerkClass;
  /** Gives the vehicle a random perk from this class each match, gone when the match ends. */
  rollsClass?: PerkClass;
}

export interface Sponsor {
  id: string;
  name: string;
  /** Flavour: who they are, not what they do. */
  description?: string;
  perkClasses: [PerkClass, PerkClass];
  notes: string[];
  rules?: SponsorRules;
  homebrew?: boolean;
}

export interface Catalog {
  vehicleTypes: VehicleType[];
  items: CatalogItem[];
  perks: PerkEntry[];
  sponsors: Sponsor[];
  perkClasses: PerkClass[];
}

/** One line on a vehicle: a catalog item or perk plus anything changed for this car. */
export interface VehicleItem {
  uid: string;
  /** Id of a catalog item or perk. */
  catalogId: string;
  cost?: number;
  slots?: number;
  ammo?: number;
  /** Weapon on a turret: fires in any direction, for three times the cans. A cost set above is the total, turret included. */
  turret?: boolean;
  note?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  owner: Owner;
  typeId: string;
  sponsorId: string | null;
  items: VehicleItem[];
  /** Which model car this is, so you can find it on the shelf, e.g. ["Red"] or ["Silver VW"]. */
  livery?: string[];
  /** What the build is meant to do, e.g. ["Durable"]. */
  roles?: string[];
  notes?: string;
  updatedAt: string;
}

/** How a vehicle's card sits among its team's cards. The order itself comes from Team.vehicleIds. */
export interface CardPlacement {
  /** Empty space before the card, in card widths. Halves work too. */
  gapBefore?: number;
  /** Empty space after the card, in card widths. */
  gapAfter?: number;
  /** The next card starts a new row. */
  endsRow?: boolean;
}

export interface TeamStyle {
  fontId?: string;
  accent?: string;
  /** Hand-arranged cards, by vehicle id. With any set, rows are centered; without, cards just fill up left to right. */
  placements?: Record<string, CardPlacement>;
}

/** Where a team's vehicle stands: racing next match, or on the team but sitting it out. */
export type TeamSlot = 'line' | 'pits';
export const teamSlots: TeamSlot[] = ['line', 'pits'];
export const teamSlotNames: Record<TeamSlot, string> = { line: 'Starting line', pits: 'In the pits' };

export interface Team {
  id: string;
  sponsorId: string | null;
  owner: Owner;

  pretitle?: string;
  name: string;

  mixedSponsors?: boolean;

  vehicleIds: string[];
  lineIds: string[];

  cansLimit?: number;
  style?: TeamStyle;
  notes?: string;
  updatedAt: string;
}

/** Everything a person can build or add: what lives in local storage and in exports. */
export interface GarageData {
  vehicles: Vehicle[];
  teams: Team[];
  /** Homebrew or missing catalog entries. */
  catalog: Partial<Catalog>;
}

export interface GarageExport extends GarageData {
  format: 'gaslands-garage';
  version: 1;
  exportedAt: string;
  exportedBy?: Owner;
}

// ---- Play mode ----

export type Condition = 'on-fire' | 'glued' | 'wrecked';
export const conditions: Condition[] = ['on-fire', 'glued', 'wrecked'];
export const conditionNames: Record<Condition, string> = {
  'on-fire': 'On Fire',
  glued: 'Glued',
  wrecked: 'Wrecked',
};

export interface VehiclePlayState {
  damage: number;
  gear: number;
  hazards: number;
  /** Shots spent, by VehicleItem uid. */
  ammoSpent: Record<string, number>;
  /** Perk ids gained for this match by perks with rollsClass, by VehicleItem uid. */
  rolledPerks?: Record<string, string>;
  conditions: Condition[];
  note: string;
}

export interface Counter {
  id: string;
  name: string;
  value: number;
}

export interface PlaySession {
  teamId: string;
  vehicles: Record<string, VehiclePlayState>;
  counters: Counter[];
}
