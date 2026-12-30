import type { CatalogItem } from "../../../types/gaslands-types";

const addUpgradeKind = (upgrades: Omit<CatalogItem, 'kind'>[]): CatalogItem[] => {
  return upgrades.map(upgrade => ({ ...upgrade, kind: 'upgrade' }));
};

export const upgrades: CatalogItem[] = addUpgradeKind([
  { id: 'armour-plating',            name: 'Armour Plating',              slots: 1, cost: 4, hullMod: 2 },
  { id: 'nuclear-engine',            name: 'Experimental Nuclear Engine', slots: 0, cost: 5, gearMod: 2, electrical: true, mishkinOnly: true},
  { id: 'teleporter',                name: 'Experimental Teleporter',     slots: 0, cost: 7, electrical: true, mishkinOnly: true },
  { id: 'exploding-ram',             name: 'Exploding Ram',               slots: 0, cost: 3, ammo: 1 },
  { id: 'extra-crewmember',          name: 'Extra Crewmember',            slots: 0, cost: 4, crewMod: 1 },
  { id: 'improvised-sludge-thrower', name: 'Improvised Sludge Thrower',   slots: 0, cost: 2, ammo: 3 },
  { id: 'nitro-booster',             name: 'Nitro Booster',               slots: 0, cost: 6, ammo: 1 },
  { id: 'ram',                       name: 'Ram',                         slots: 1, cost: 4 },
  { id: 'roll-cage',                 name: 'Roll Cage',                   slots: 1, cost: 4 },
  { id: 'tank-tracks',               name: 'Tank Tracks',                 slots: 1, cost: 4, handlingMod: 1, gearMod: -1 },
  { id: 'turret-mounting',           name: 'Turret Mounting',             slots: 0, cost: 0, note: 'Triples the cost of the weapon it carries, which can then fire in any direction.' },
]);
