import { createContext, useContext } from 'react';
import type { Catalog, GarageData, Owner, PerkEntry, Sponsor, Team, Vehicle, VehicleType, CatalogItem } from '../../../../types/gaslands-types';

/** homebrew: built in, but not from the rulebook. shared: straight from the project file. modified: a shared entry edited on this device. local: only on this device. */
export type Origin = 'builtin' | 'homebrew' | 'shared' | 'modified' | 'local';

export type CatalogSection = 'items' | 'perks' | 'vehicleTypes' | 'sponsors';
export const catalogSections: CatalogSection[] = ['items', 'perks', 'vehicleTypes', 'sponsors'];
export const countCatalog = (catalog: Partial<Catalog>) => catalogSections.reduce((n, s) => n + (catalog[s]?.length ?? 0), 0);
export type CatalogEntry = VehicleType | CatalogItem | PerkEntry | Sponsor;

export interface ImportSummary {
  vehicles: number;
  teams: number;
  catalog: number;
}

export interface GarageApi {
  catalog: Catalog;
  vehicles: Vehicle[];
  teams: Team[];
  /** Only what this device has added or changed. */
  local: GarageData;
  vehicleOrigin: (id: string) => Origin;
  teamOrigin: (id: string) => Origin;
  catalogOrigin: (section: CatalogSection, id: string) => Origin;

  /** Who's using this device. New vehicles and teams are theirs. */
  driver: Owner | null;
  /** Pass null to forget the choice and ask again. */
  setDriver: (owner: Owner | null) => void;
  /** Whose vehicles and teams are listed. */
  shownOwners: Owner[];
  toggleOwner: (owner: Owner) => void;
  showHomebrew: boolean;
  setShowHomebrew: (on: boolean) => void;
  visibleSponsors: (keepId?: string | null) => Sponsor[];
  /** Leaves out entries whose owner is switched off. */
  visible: <T extends { owner: Owner }>(list: T[]) => T[];

  saveVehicle: (vehicle: Vehicle) => void;
  deleteVehicle: (id: string) => void;
  saveTeam: (team: Team) => void;
  deleteTeam: (id: string) => void;
  /** Drops this device's changes to a shared entry. */
  revertVehicle: (id: string) => void;
  revertTeam: (id: string) => void;
  saveCatalogEntry: (section: CatalogSection, entry: CatalogEntry) => void;
  deleteCatalogEntry: (section: CatalogSection, id: string) => void;
  importGarage: (data: GarageData) => ImportSummary;
  /** Forgets every vehicle, team and catalog entry saved on this device. */
  clearLocal: () => void;
}

export const GarageContext = createContext<GarageApi | null>(null);

export function useGarage(): GarageApi {
  const api = useContext(GarageContext);
  if (!api) throw new Error('useGarage must be used inside GarageProvider');
  return api;
}
