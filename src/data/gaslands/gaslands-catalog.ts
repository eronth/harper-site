import { perkClasses, type Catalog } from '../../types/gaslands-types';
import { vehicleTypes } from './game catalog/vehicle-catalog';
import { sponsorItems, sponsors } from './game catalog/sponsor-catalog';
import { weapons } from './game catalog/weapon-catalog';
import { upgrades } from './game catalog/upgrade-catalog';
import { perks } from './game catalog/perk-catalog';

/*
 * Built-in Gaslands: Refuelled rules data for the team builder.
 *
 * Names and numbers only; effect text belongs in your rulebook.
 * 
 * Still to fill in:
 *  - perk descriptions in game catalog/perk-catalog.ts
 *
 * People can add homebrew entries in the builder's Catalog tab; exported entries
 * can be pasted in there (or into the shared garage's catalog) to make them official.
 */

export const builtInCatalog: Catalog = {
  vehicleTypes,
  items: [...weapons, ...upgrades, ...sponsorItems],
  perks,
  sponsors,
  perkClasses,
};

/** Hazard tokens at which a vehicle wipes out. */
export const wipeoutHazards = 6;
