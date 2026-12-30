import type { CatalogItem } from "../../../types/gaslands-types";

const addWeaponKind = (weapons: Omit<CatalogItem, 'kind'>[]): CatalogItem[] => {
  return weapons.map(weapon => ({ ...weapon, kind: 'weapon' }));
};

const crewFired = true;
const electrical = true;
const mishkinOnly = true;

export const weapons: CatalogItem[] = addWeaponKind([
  { id: '125mm-cannon',            name: '125mm Cannon',            range: 'double',      attack: '8D6',   slots: 3, cost: 6, ammo: 3 },
  { id: 'arc-lightning-projector', name: 'Arc Lightning Projector', range: 'double',      attack: '6D6',   slots: 2, cost: 6, ammo: 1, electrical, mishkinOnly },
  { id: 'bazooka',                 name: 'Bazooka',                 range: 'double',      attack: '3D6',   slots: 2, cost: 4, ammo: 3 },
  { id: 'bfg',                     name: 'BFG',                     range: 'double',      attack: '10D6',  slots: 3, cost: 1, ammo: 1 },
  { id: 'blunderbuss',             name: 'Blunderbuss',             range: 'small burst', attack: '2D6',   slots: 0, cost: 2, crewFired },
  { id: 'caltrop-dropper',         name: 'Caltrop Dropper',         range: 'dropped',     attack: '2D6',   slots: 1, cost: 1, ammo: 3 },
  { id: 'combat-laser',            name: 'Combat Laser',            range: 'double',      attack: '3D6',   slots: 1, cost: 5 },
  { id: 'death-ray',               name: 'Death Ray',               range: 'double',      attack: '3D6',   slots: 1, cost: 3, ammo: 1, electrical, mishkinOnly },
  { id: 'flamethrower',            name: 'Flamethrower',            range: 'large burst', attack: '6D6',   slots: 2, cost: 4, ammo: 3 },
  { id: 'gas-grenades',            name: 'Gas Grenades',            range: 'medium',      attack: '(1D6)', slots: 0, cost: 1, ammo: 5, crewFired },
  { id: 'glue-dropper',            name: 'Glue Dropper',            range: 'dropped',                      slots: 1, cost: 1, ammo: 1 },
  { id: 'grabber-arm',             name: 'Grabber Arm',             range: 'short',       attack: '3D6',   slots: 1, cost: 6 },
  { id: 'grav-gun',                name: 'Grav Gun',                range: 'double',      attack: '(3D6)', slots: 1, cost: 2, ammo: 1, electrical, mishkinOnly },
  { id: 'grenades',                name: 'Grenades',                range: 'medium',      attack: '1D6',   slots: 0, cost: 1, ammo: 5, crewFired },
  { id: 'handgun',                 name: 'Handgun',                 range: 'medium',      attack: '1D6',   slots: 0, cost: 0, crewFired },
  { id: 'harpoon',                 name: 'Harpoon',                 range: 'double',      attack: '(5D6)', slots: 1, cost: 2 },
  { id: 'heavy-machine-gun',       name: 'Heavy Machine Gun',       range: 'double',      attack: '3D6',   slots: 1, cost: 3 },
  { id: 'kinetic-super-booster',   name: 'Kinetic Super Booster',   range: 'double',      attack: '(6D6)', slots: 2, cost: 6, ammo: 1, electrical, mishkinOnly },
  { id: 'machine-gun',             name: 'Machine Gun',             range: 'double',      attack: '2D6',   slots: 1, cost: 2 },
  { id: 'magnetic-jammer',         name: 'Magnetic Jammer',         range: 'double',                       slots: 0, cost: 2, electrical, mishkinOnly },
  { id: 'magnum',                  name: 'Magnum',                  range: 'double',      attack: '1D6',   slots: 0, cost: 3, crewFired },
  { id: 'mine-dropper',            name: 'Mine Dropper',            range: 'dropped',     attack: '4D6',   slots: 1, cost: 1, ammo: 3 },
  { id: 'minigun',                 name: 'Minigun',                 range: 'double',      attack: '4D6',   slots: 1, cost: 5 },
  { id: 'molotov-cocktails',       name: 'Molotov Cocktails',       range: 'medium',      attack: '1D6',   slots: 0, cost: 1, ammo: 5, crewFired },
  { id: 'mortar',                  name: 'Mortar',                  range: 'double',      attack: '4D6',   slots: 1, cost: 4, ammo: 3 },
  { id: 'napalm-dropper',          name: 'Napalm Dropper',          range: 'dropped',     attack: '4D6',   slots: 1, cost: 1, ammo: 3 },
  { id: 'oil-slick-dropper',       name: 'Oil Slick Dropper',       range: 'dropped',                      slots: 0, cost: 2, ammo: 3 },
  { id: 'rc-car-bombs',            name: 'RC Car Bombs',            range: 'dropped',     attack: '4D6',   slots: 0, cost: 3, ammo: 3 },
  // Page 2 in the book.
  { id: 'rockets',                 name: 'Rockets',                 range: 'double',      attack: '6D6',   slots: 2, cost: 5, ammo: 3 },
  { id: 'sentry-gun-dropper',      name: 'Sentry Gun Dropper',      range: 'dropped',     attack: '2D6',   slots: 0, cost: 3, ammo: 3 },
  { id: 'shotgun',                 name: 'Shotgun',                 range: 'long',        attack: '*',     slots: 0, cost: 4, crewFired },
  { id: 'smoke-dropper',           name: 'Smoke Dropper',           range: 'dropped',                      slots: 0, cost: 1, ammo: 3 },
  { id: 'steel-nets',              name: 'Steel Nets',              range: 'short',       attack: '(3D6)', slots: 0, cost: 2, crewFired },
  { id: 'submachine-gun',          name: 'Submachine Gun',          range: 'medium',      attack: '3D6',   slots: 0, cost: 5, crewFired },
  { id: 'thumper',                 name: 'Thumper',                 range: 'medium',                       slots: 2, cost: 4, ammo: 1, electrical, mishkinOnly },
  { id: 'wall-of-amplifiers',      name: 'Wall of Amplifiers',      range: 'medium',                       slots: 3, cost: 4 },
  { id: 'wreck-lobber',            name: 'Wreck Lobber',            range: 'double/dropped',              slots: 4, cost: 4, ammo: 3 },
  { id: 'wrecking-ball',           name: 'Wrecking Ball',           range: 'short',       attack: '*',     slots: 3, cost: 2 },
]);
