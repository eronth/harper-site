import { useCallback, useEffect, useMemo, useState } from 'react';
import type { GarageData, Owner, Team, Vehicle } from '../../../../types/gaslands-types';
import { builtInCatalog } from '../../../../data/gaslands/gaslands-catalog';
import { sharedGarage } from '../../../../data/gaslands/gaslands-shared-garage';
import { mergeCatalogs, removeFromTeam } from '../lib/gaslands-rules';
import { emptyGarage, readGarage, readJSON, removeKey, storageKeys, writeJSON } from '../lib/gaslands-storage';
import { GarageContext, catalogSections, type CatalogSection, type GarageApi, type Origin } from './garage-context';

const now = () => new Date().toISOString();

function upsert<T extends { id: string }>(list: T[], entry: T): T[] {
  const i = list.findIndex(e => e.id === entry.id);
  return i === -1 ? [...list, entry] : list.map(e => (e.id === entry.id ? entry : e));
}

/** Shared entries in their own order (local edits swapped in), then local-only additions. */
function mergeById<T extends { id: string }>(shared: T[], local: T[]): T[] {
  const localById = new Map(local.map(l => [l.id, l]));
  const sharedIds = new Set(shared.map(s => s.id));
  return [...shared.map(s => localById.get(s.id) ?? s), ...local.filter(l => !sharedIds.has(l.id))];
}

export default function GarageProvider({ children }: React.PropsWithChildren) {
  const [local, setLocal] = useState<GarageData>(readGarage);
  const [driver, setDriverState] = useState<Owner | null>(() => readJSON<Owner | null>(storageKeys.driver, null));
  const [showAll, setShowAllState] = useState(() => readJSON(storageKeys.showAll, false));
  const [showHomebrew, setShowHomebrewState] = useState(() => readJSON(storageKeys.showHomebrew, false));

  useEffect(() => writeJSON(storageKeys.garage, local), [local]);

  // Pick up changes made in another tab (e.g. play mode open on the side)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === storageKeys.garage) setLocal(readGarage());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setDriver = useCallback((owner: Owner | null) => {
    setDriverState(owner);
    if (owner) writeJSON(storageKeys.driver, owner);
    else removeKey(storageKeys.driver);
  }, []);

  const setShowAll = useCallback((on: boolean) => {
    setShowAllState(on);
    writeJSON(storageKeys.showAll, on);
  }, []);

  const setShowHomebrew = useCallback((on: boolean) => {
    setShowHomebrewState(on);
    writeJSON(storageKeys.showHomebrew, on);
  }, []);

  const catalog = useMemo(() => mergeCatalogs(builtInCatalog, sharedGarage.catalog, local.catalog), [local.catalog]);
  const vehicles = useMemo(() => mergeById(sharedGarage.vehicles, local.vehicles), [local.vehicles]);
  const teams = useMemo(() => mergeById(sharedGarage.teams, local.teams), [local.teams]);

  const originOf = useCallback(
    (sharedList: { id: string }[], localList: { id: string }[], id: string): Origin => {
      const inShared = sharedList.some(e => e.id === id);
      const inLocal = localList.some(e => e.id === id);
      if (inShared) return inLocal ? 'modified' : 'shared';
      return 'local';
    },
    [],
  );

  const api = useMemo<GarageApi>(() => {
    const saveTeam = (team: Team) =>
      setLocal(prev => ({ ...prev, teams: upsert(prev.teams, { ...team, updatedAt: now() }) }));

    return {
      catalog,
      vehicles,
      teams,
      local,
      vehicleOrigin: id => originOf(sharedGarage.vehicles, local.vehicles, id),
      teamOrigin: id => originOf(sharedGarage.teams, local.teams, id),
      catalogOrigin: (section: CatalogSection, id: string) => {
        const inLocal = (local.catalog[section] ?? []).some(e => e.id === id);
        const inShared = (sharedGarage.catalog[section] ?? []).some(e => e.id === id);
        const builtIn = (builtInCatalog[section] as { id: string; homebrew?: boolean }[]).find(e => e.id === id);
        if (inLocal) return inShared || builtIn ? 'modified' : 'local';
        if (inShared) return 'shared';
        return builtIn?.homebrew ? 'homebrew' : 'builtin';
      },

      driver,
      setDriver,
      showAll,
      setShowAll,
      showHomebrew,
      setShowHomebrew,
      visibleSponsors: keepId => catalog.sponsors.filter(s => showHomebrew || !s.homebrew || s.id === keepId),
      visible: list => (showAll || !driver ? list : list.filter(e => e.owner === driver)),

      saveVehicle: (vehicle: Vehicle) =>
        setLocal(prev => ({ ...prev, vehicles: upsert(prev.vehicles, { ...vehicle, updatedAt: now() }) })),

      deleteVehicle: (id: string) => {
        // Pull it off every team first; for shared teams that saves a local edit
        for (const team of teams) {
          if (team.vehicleIds.includes(id)) saveTeam(removeFromTeam(team, id));
        }
        setLocal(prev => ({ ...prev, vehicles: prev.vehicles.filter(v => v.id !== id) }));
      },

      saveTeam,
      deleteTeam: (id: string) => setLocal(prev => ({ ...prev, teams: prev.teams.filter(t => t.id !== id) })),
      revertVehicle: (id: string) => setLocal(prev => ({ ...prev, vehicles: prev.vehicles.filter(v => v.id !== id) })),
      revertTeam: (id: string) => setLocal(prev => ({ ...prev, teams: prev.teams.filter(t => t.id !== id) })),

      saveCatalogEntry: (section, entry) =>
        setLocal(prev => ({
          ...prev,
          catalog: { ...prev.catalog, [section]: upsert((prev.catalog[section] ?? []) as typeof entry[], entry) },
        })),
      deleteCatalogEntry: (section, id) =>
        setLocal(prev => ({
          ...prev,
          catalog: { ...prev.catalog, [section]: (prev.catalog[section] ?? []).filter((e: { id: string }) => e.id !== id) },
        })),

      clearLocal: () => setLocal(emptyGarage()),

      importGarage: (data: GarageData) => {
        const catalogCount = catalogSections.reduce((n, s) => n + (data.catalog[s]?.length ?? 0), 0);
        setLocal(prev => {
          const next: GarageData = {
            vehicles: data.vehicles.reduce(upsert, prev.vehicles),
            teams: data.teams.reduce(upsert, prev.teams),
            catalog: { ...prev.catalog },
          };
          for (const s of catalogSections) {
            const incoming = (data.catalog[s] ?? []) as { id: string }[];
            next.catalog = { ...next.catalog, [s]: incoming.reduce(upsert, (prev.catalog[s] ?? []) as { id: string }[]) };
          }
          return next;
        });
        return { vehicles: data.vehicles.length, teams: data.teams.length, catalog: catalogCount };
      },
    };
  }, [catalog, vehicles, teams, local, driver, setDriver, showAll, setShowAll, showHomebrew, setShowHomebrew, originOf]);

  return <GarageContext.Provider value={api}>{children}</GarageContext.Provider>;
}
