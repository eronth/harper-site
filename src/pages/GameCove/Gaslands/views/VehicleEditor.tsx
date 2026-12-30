import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown, faArrowsSpin, faArrowUp, faCopy, faRotateLeft, faTrash, faXmark } from '@fortawesome/free-solid-svg-icons';
import { owners, ownerNames, type Owner, type Vehicle, type VehicleItem } from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { addToTeam, canMountOnTurret, newId, resolveItem, findSponsor } from '../lib/gaslands-rules';
import { glBase } from '../lib/gaslands-style';
import UnitCard from '../components/UnitCard';
import ItemPicker from '../components/ItemPicker';
import { DescriptorInput, KindIcon, OptionalNumber, OriginBadge } from '../components/bits';

export default function VehicleEditor() {
  const { vehicleId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const garage = useGarage();
  const { catalog, vehicles, driver } = garage;

  const existing = vehicles.find(v => v.id === vehicleId);
  const isNew = vehicleId === 'new';
  const forTeam = garage.teams.find(t => t.id === params.get('team'));

  const [draft, setDraft] = useState<Vehicle>(() =>
    existing ?? {
      id: newId('car'),
      name: '',
      owner: forTeam?.owner ?? driver ?? 'nic',
      typeId: 'car',
      sponsorId: forTeam?.sponsorId ?? null,
      items: [],
      updatedAt: '',
    },
  );

  if (!existing && !isNew) {
    return (
      <section>
        <p className="gl-empty-state">That vehicle isn't in the garage. <Link to={`${glBase}/vehicles`}>Back to vehicles</Link></p>
      </section>
    );
  }

  const origin = isNew ? 'local' : garage.vehicleOrigin(draft.id);
  const set = (patch: Partial<Vehicle>) => setDraft(prev => ({ ...prev, ...patch }));
  const setLine = (uid: string, patch: Partial<VehicleItem>) =>
    set({ items: draft.items.map(l => (l.uid === uid ? { ...l, ...patch } : l)) });
  const moveLine = (index: number, by: number) => {
    const items = [...draft.items];
    const [line] = items.splice(index, 1);
    items.splice(index + by, 0, line);
    set({ items });
  };
  const sponsor = findSponsor(catalog, draft.sponsorId ?? forTeam?.sponsorId);
  const type = catalog.vehicleTypes.find(t => t.id === draft.typeId);
  const joinsTeam = !!forTeam && !forTeam.vehicleIds.includes(draft.id);
  const backTo = forTeam ? `${glBase}/teams/${forTeam.id}` : `${glBase}/vehicles`;

  const save = () => {
    const vehicle = { ...draft, name: draft.name.trim() || 'Unnamed vehicle' };
    garage.saveVehicle(vehicle);
    if (joinsTeam) {
      const joined = addToTeam(forTeam, vehicle, catalog);
      if ('team' in joined) garage.saveTeam(joined.team);
      else alert(`Saved, but it couldn't join ${forTeam.name}: ${joined.problem}`);
    }
    navigate(backTo);
  };

  const duplicate = () => {
    const copy = { ...draft, id: newId('car'), name: `${draft.name || 'Unnamed vehicle'} (copy)`, owner: driver ?? draft.owner };
    garage.saveVehicle(copy);
    navigate(`${glBase}/vehicles/${copy.id}`);
  };

  const remove = () => {
    if (!confirm(`Scrap ${draft.name || 'this vehicle'}? It comes off every team too.`)) return;
    garage.deleteVehicle(draft.id);
    navigate(`${glBase}/vehicles`);
  };

  return (
    <section>
      <div className="gl-toolbar">
        <h2>{isNew ? 'New vehicle' : `Edit ${existing?.name}`}</h2>
        {!isNew && <OriginBadge origin={origin} />}
        {joinsTeam && <span className="gl-hint">Joins <strong>{forTeam.name}</strong> when saved</span>}
      </div>

      {(origin === 'shared' || origin === 'modified') && (
        <p className="gl-hint">
          This vehicle is in the shared garage. Saving keeps your changes on this device; export them to make them stick for everyone.
        </p>
      )}

      <div className="gl-editor-layout">
        <div>
          <div className="gl-form-grid">
            <label className="gl-span-2">Name
              <input value={draft.name} placeholder="e.g. Party Bus" onChange={e => set({ name: e.target.value })} autoFocus={isNew} />
            </label>
            <label>Which car (comma-separated)
              <DescriptorInput value={draft.livery} placeholder="e.g. Silver, VW" onChange={livery => set({ livery })} />
            </label>
            <label>Built for (comma-separated)
              <DescriptorInput value={draft.roles} placeholder="e.g. Durable, Ramming" onChange={roles => set({ roles })} />
            </label>
            <label className="gl-span-2">Owner
              <select value={draft.owner} onChange={e => set({ owner: e.target.value as Owner })}>
                {owners.map(o => <option key={o} value={o}>{ownerNames[o]}</option>)}
              </select>
            </label>
            <label className="gl-span-2">Vehicle type
              <select value={draft.typeId} onChange={e => set({ typeId: e.target.value })}>
                {catalog.vehicleTypes.map(t => (
                  <option key={t.id} value={t.id}>{t.name}: {t.cost} cans, {t.weight}</option>
                ))}
              </select>
            </label>
            <label className="gl-span-2">Sponsor
              <select value={draft.sponsorId ?? ''} onChange={e => set({ sponsorId: e.target.value || null })}>
                <option value="">No sponsor{forTeam?.sponsorId ? ' (uses the team’s)' : ''}</option>
                {garage.visibleSponsors(draft.sponsorId).map(s => <option key={s.id} value={s.id}>{s.name} ({s.perkClasses.join(', ')})</option>)}
              </select>
            </label>
          </div>

          <h3>Skills &amp; equipment</h3>
          {draft.items.length > 0 && (
            <div className="gl-lines">
              <div className="gl-line gl-line-head" aria-hidden>
                <span /> <span>Item</span> <span>Ammo</span> <span>Slots</span> <span>Cans</span> <span />
              </div>
              {draft.items.map((line, index) => {
                const r = resolveItem(catalog, line, sponsor, type);
                // What the line shows when nothing's been typed over it
                const defaults = resolveItem(catalog, { uid: line.uid, catalogId: line.catalogId, turret: line.turret }, sponsor, type);
                return (
                  <div className="gl-line" key={line.uid}>
                    <KindIcon kind={r.kind} />
                    <div className="gl-line-name">
                      <strong className={r.missing ? 'gl-missing' : ''}>{r.name}</strong>
                      {r.item?.attack && <small> {[r.item.attack, r.item.range].filter(Boolean).join(' · ')}</small>}
                      {(line.turret || canMountOnTurret(r.item)) && (
                        <button
                          type="button"
                          className={`gl-btn gl-btn-small ${line.turret ? 'active' : ''}`}
                          aria-pressed={!!line.turret}
                          title="Fires in any direction, for three times the cans"
                          onClick={() => setLine(line.uid, { turret: line.turret ? undefined : true })}
                        >
                          <FontAwesomeIcon icon={faArrowsSpin} /> Turret
                        </button>
                      )}
                      <input
                        className="gl-line-note"
                        placeholder={(r.item?.note ?? r.perk?.description) || 'Note (e.g. facing)'}
                        value={line.note ?? ''}
                        onChange={e => setLine(line.uid, { note: e.target.value || undefined })}
                      />
                    </div>
                    <OptionalNumber label={`${r.name} ammo`} value={line.ammo} placeholder={defaults.ammo ?? '∞'} onChange={ammo => setLine(line.uid, { ammo })} />
                    <OptionalNumber label={`${r.name} slots`} value={line.slots} placeholder={defaults.slots} onChange={slots => setLine(line.uid, { slots })} />
                    <OptionalNumber label={`${r.name} cans`} value={line.cost} placeholder={defaults.cost} onChange={cost => setLine(line.uid, { cost })} />
                    <div className="gl-line-buttons">
                      <button type="button" aria-label="Move up" disabled={index === 0} onClick={() => moveLine(index, -1)}><FontAwesomeIcon icon={faArrowUp} /></button>
                      <button type="button" aria-label="Move down" disabled={index === draft.items.length - 1} onClick={() => moveLine(index, 1)}><FontAwesomeIcon icon={faArrowDown} /></button>
                      <button type="button" aria-label={`Remove ${r.name}`} onClick={() => set({ items: draft.items.filter(l => l.uid !== line.uid) })}><FontAwesomeIcon icon={faXmark} /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <p className="gl-hint">Leave ammo, slots or cans blank to use the catalog value; type a number to change it for this car only.</p>

          <ItemPicker sponsor={sponsor} type={type} onPick={catalogId => set({ items: [...draft.items, { uid: newId('line'), catalogId }] })} />

          <label className="gl-block">Notes
            <textarea rows={3} value={draft.notes ?? ''} onChange={e => set({ notes: e.target.value || undefined })} />
          </label>
        </div>

        <aside className="gl-editor-preview">
          <UnitCard vehicle={draft} teamSponsorId={forTeam?.sponsorId} />
          <div className="gl-editor-actions">
            <button type="button" className="gl-btn gl-btn-primary" onClick={save}>Save vehicle</button>
            <Link className="gl-btn" to={backTo}>Cancel</Link>
            {!isNew && <button type="button" className="gl-btn" onClick={duplicate}><FontAwesomeIcon icon={faCopy} /> Duplicate</button>}
            {origin === 'modified' && (
              <button type="button" className="gl-btn" onClick={() => { garage.revertVehicle(draft.id); navigate(`${glBase}/vehicles`); }}>
                <FontAwesomeIcon icon={faRotateLeft} /> Undo my changes
              </button>
            )}
            {origin === 'local' && !isNew && (
              <button type="button" className="gl-btn gl-btn-danger" onClick={remove}><FontAwesomeIcon icon={faTrash} /> Scrap</button>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
