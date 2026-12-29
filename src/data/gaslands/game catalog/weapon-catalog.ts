import type { CatalogItem } from "../../../types/gaslands-types";

const addWeaponKind = (weapons: Omit<CatalogItem, 'kind'>[]): CatalogItem[] => {
  return weapons.map(weapon => ({ ...weapon, kind: 'weapon' }));
};

export const weapons: CatalogItem[] = addWeaponKind([
  // Vehicle-mounted
  { id: 'machine-gun',             name: 'Machine Gun',             range: 'double',      attack: '2D6',  slots: 1, cost: 2 },
  { id: 'heavy-machine-gun',       name: 'Heavy Machine Gun',       range: 'double',      attack: '3D6',  slots: 1, cost: 3 },
  { id: 'minigun',                 name: 'Minigun',                 range: 'double',      attack: '4D6',  slots: 1, cost: 5 },
  { id: '125mm-cannon',            name: '125mm Cannon',            range: 'double',      attack: '8D6',  slots: 3, cost: 6, ammo: 3 },
  { id: 'arc-lightning-projector', name: 'Arc Lightning Projector', range: 'double',      attack: '6D6',  slots: 2, cost: 6, ammo: 1, electrical: true, mishkinOnly: true },
  { id: 'bazooka',                 name: 'Bazooka',                 range: 'double',      attack: '3D6',  slots: 2, cost: 4, ammo: 3 },
  { id: 'bfg',                     name: 'BFG',                     range: 'double',      attack: '10D6', slots: 3, cost: 1, ammo: 1 },
  { id: 'combat-laser',            name: 'Combat Laser',            range: 'double',      attack: '3D6',  slots: 1, cost: 5, electrical: true },
  { id: 'death-ray',               name: 'Death Ray',               range: 'double',      attack: '3D6',  slots: 1, cost: 3, ammo: 1, electrical: true, mishkinOnly: true },
  { id: 'flamethrower',            name: 'Flamethrower',            range: 'large burst', attack: '6D6',  slots: 2, cost: 4, ammo: 3 },
  { id: 'grabber-arm',             name: 'Grabber Arm',             range: 'short',       attack: '3D6',  slots: 1, cost: 6 },
  { id: 'grav-gun',                name: 'Grav Gun',                range: 'double',      attack: '(3D6)', slots: 1, cost: 2, ammo: 1, electrical: true, mishkinOnly: true },
  { id: 'harpoon',                 name: 'Harpoon',                 range: 'double',      attack: '5D6',  slots: 1, cost: 2 },
  { id: 'kinetic-super-booster',   name: 'Kinetic Super Booster',   range: 'double',      attack: '(6D6)', slots: 2, cost: 6, ammo: 1, electrical: true, mishkinOnly: true },
  { id: 'magnetic-jammer',         name: 'Magnetic Jammer',         range: 'double',                      slots: 0, cost: 2, electrical: true, mishkinOnly: true },
  { id: 'mortar',                  name: 'Mortar',                  range: 'double',      attack: '4D6',  slots: 1, cost: 4, ammo: 3 },
  { id: 'rockets',                 name: 'Rockets',                 range: 'double',      attack: '6D6',  slots: 2, cost: 5, ammo: 3 },
  { id: 'thumper',                 name: 'Thumper',                 range: 'medium',                      slots: 2, cost: 4, ammo: 1, electrical: true, mishkinOnly: true },
  { id: 'wall-of-amplifiers',      name: 'Wall of Amplifiers',      range: 'medium',                      slots: 3, cost: 4 },
  { id: 'wrecking-ball',           name: 'Wrecking Ball',           range: 'short',       attack: '*',    slots: 3, cost: 2 },
  // Dropped
  { id: 'caltrop-dropper',         name: 'Caltrop Dropper',         range: 'dropped',     attack: '2D6', slots: 1, cost: 1, ammo: 3 },
  { id: 'glue-dropper',            name: 'Glue Dropper',            range: 'dropped',                    slots: 1, cost: 1, ammo: 1 },
  { id: 'mine-dropper',            name: 'Mine Dropper',            range: 'dropped',     attack: '4D6', slots: 1, cost: 1, ammo: 3 },
  { id: 'napalm-dropper',          name: 'Napalm Dropper',          range: 'dropped',     attack: '4D6', slots: 1, cost: 1, ammo: 3 },
  { id: 'oil-slick-dropper',       name: 'Oil Slick Dropper',       range: 'dropped',                    slots: 0, cost: 2, ammo: 3 },
  { id: 'rc-car-bombs',            name: 'RC Car Bombs',            range: 'dropped',     attack: '4D6', slots: 0, cost: 3, ammo: 3 },
  { id: 'sentry-gun-dropper',      name: 'Sentry Gun Dropper',      range: 'dropped',     attack: '2D6', slots: 0, cost: 3, ammo: 3 },
  { id: 'smoke-dropper',           name: 'Smoke Dropper',           range: 'dropped',                    slots: 0, cost: 1, ammo: 3 },
  // Crew fired
  { id: 'handgun',                 name: 'Handgun',                 range: 'medium',      attack: '1D6', slots: 0, cost: 0, crewFired: true },
  { id: 'submachine-gun',          name: 'Submachine Gun',          range: 'medium',      attack: '3D6', slots: 0, cost: 5, crewFired: true },
  { id: 'magnum',                  name: 'Magnum',                  range: 'double',      attack: '1D6', slots: 0, cost: 3, crewFired: true },
  { id: 'steel-nets',              name: 'Steel Nets',              range: 'short',       attack: '3D6', slots: 0, cost: 2, crewFired: true },
  { id: 'grenades',                name: 'Grenades',                range: 'medium',      attack: '1D6', slots: 0, cost: 1, ammo: 5, crewFired: true },
  { id: 'molotov-cocktails',       name: 'Molotov Cocktails',       range: 'medium',      attack: '1D6', slots: 0, cost: 1, ammo: 5, crewFired: true },
]);
