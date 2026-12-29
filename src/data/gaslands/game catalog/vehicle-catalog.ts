import type { VehicleType } from "../../../types/gaslands-types";

export const vehicleTypes: VehicleType[] = [
  { id: 'drag-racer',        name: 'Drag Racer',        weight: 'lightweight',  hull:  4, handling: 4, maxGear: 6, crew: 1, slots: 2, cost:  5, specials: ['Jet Engine'] },
  { id: 'bike',              name: 'Bike',              weight: 'lightweight',  hull:  4, handling: 5, maxGear: 6, crew: 1, slots: 1, cost:  5, specials: ['Full Throttle', 'Pivot'] },
  { id: 'buggy',             name: 'Buggy',             weight: 'lightweight',  hull:  6, handling: 4, maxGear: 6, crew: 2, slots: 2, cost:  6, specials: ['Roll Cage'] },
  { id: 'bike-with-sidecar', name: 'Bike with Sidecar', weight: 'lightweight',  hull:  4, handling: 5, maxGear: 6, crew: 2, slots: 2, cost:  8, specials: ['Full Throttle', 'Pivot'] },
  { id: 'ice-cream-truck',   name: 'Ice Cream Truck',   weight: 'middleweight', hull: 10, handling: 2, maxGear: 4, crew: 2, slots: 2, cost:  8, specials: ['Infuriating Jingle'] },
  { id: 'car',               name: 'Car',               weight: 'middleweight', hull: 10, handling: 3, maxGear: 5, crew: 2, slots: 2, cost: 12 },
  { id: 'performance-car',   name: 'Performance Car',   weight: 'middleweight', hull:  8, handling: 4, maxGear: 6, crew: 1, slots: 2, cost: 15, specials: ['Slip Away'] },
  { id: 'truck',             name: 'Truck',             weight: 'middleweight', hull: 12, handling: 2, maxGear: 4, crew: 3, slots: 3, cost: 15 },
  { id: 'gyrocopter',        name: 'Gyrocopter',        weight: 'lightweight',  hull:  4, handling: 4, maxGear: 6, crew: 1, slots: 0, cost: 10, specials: ['Airwolf', 'Airborn'] },
  { id: 'ambulance',         name: 'Ambulance',         weight: 'middleweight', hull: 12, handling: 2, maxGear: 5, crew: 3, slots: 3, cost: 20, specials: ['Uppers', 'Downers'] },
  { id: 'monster-truck',     name: 'Monster Truck',     weight: 'heavyweight',  hull: 10, handling: 3, maxGear: 4, crew: 2, slots: 2, cost: 25, specials: ['All Terrain', 'Up and Over'] },
  { id: 'heavy-truck',       name: 'Heavy Truck',       weight: 'heavyweight',  hull: 14, handling: 2, maxGear: 3, crew: 4, slots: 5, cost: 25 },
  { id: 'bus',               name: 'Bus',               weight: 'heavyweight',  hull: 16, handling: 2, maxGear: 3, crew: 8, slots: 3, cost: 30 },
  { id: 'helicopter',        name: 'Helicopter',        weight: 'heavyweight',  hull:  8, handling: 3, maxGear: 4, crew: 3, slots: 4, cost: 30, specials: ['Airwolf', 'Airborn'], restricted: true },
  { id: 'tank',              name: 'Tank',              weight: 'heavyweight',  hull: 20, handling: 4, maxGear: 3, crew: 3, slots: 4, cost: 40, specials: ['Pivot', 'Up and Over', 'All Terrain', 'Turret'], restricted: true },
  { id: 'war-rig',           name: 'War Rig',           weight: 'heavyweight',  hull: 26, handling: 2, maxGear: 4, crew: 5, slots: 5, cost: 40, specials: ['See War Rig rules.']},
];
