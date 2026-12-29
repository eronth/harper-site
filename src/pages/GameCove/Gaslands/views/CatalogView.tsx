import { Fragment, useState, type ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen, faPlus, faRotateLeft, faTrash } from '@fortawesome/free-solid-svg-icons';
import { itemKinds, lineKindNames, type CatalogItem, type LineKind } from '../../../../types/gaslands-types';
import { useGarage, type CatalogSection } from '../garage/garage-context';
import { slotsText, specialRules } from '../lib/gaslands-rules';
import { KindIcon, OriginBadge } from '../components/bits';
import { CatalogItemForm, PerkForm, SponsorForm, VehicleTypeForm } from '../components/CatalogForms';

/** Stands in for an entry id while adding, since a new entry has none yet. */
const NEW = 'new entry';

/** Weapons and upgrades are stored together as items, but shown apart as the rulebook does. */
type CatalogTab = 'weapons' | 'upgrades' | Exclude<CatalogSection, 'items'>;
const tabNames: Record<CatalogTab, string> = {
  weapons: 'Weapons', upgrades: 'Upgrades', perks: 'Perks', vehicleTypes: 'Vehicle types', sponsors: 'Sponsors',
};
/** Vehicle types and sponsors borrow the icon of the item kind they go with. */
const tabIcons: Record<CatalogTab, LineKind> = {
  weapons: 'weapon', upgrades: 'upgrade', perks: 'perk', vehicleTypes: 'special', sponsors: 'sponsor',
};
const tabs = Object.keys(tabNames) as CatalogTab[];

export default function CatalogView() {
  const { catalog, catalogOrigin, saveCatalogEntry, deleteCatalogEntry, visibleSponsors } = useGarage();
  const [tab, setTab] = useState<CatalogTab>('weapons');
  const [editing, setEditing] = useState<string | null>(null);

  // A sponsor stays listed while it or one of its items is being edited, even if homebrew gets switched off
  const listedSponsors = visibleSponsors(catalog.items.find(i => i.id === editing)?.sponsorId ?? editing);

  const done = () => setEditing(null);

  const rowActions = (s: CatalogSection, entry: { id: string; name: string }) => {
    const origin = catalogOrigin(s, entry.id);
    return (
      <td><div className="gl-row-actions">
        <OriginBadge origin={origin} />
        <button type="button" className="gl-btn gl-btn-small gl-btn-icon" aria-label={`Edit ${entry.name}`} onClick={() => setEditing(entry.id)}><FontAwesomeIcon icon={faPen} /></button>
        {origin === 'modified' && (
          <button type="button" className="gl-btn gl-btn-small gl-btn-icon" aria-label={`Undo my changes to ${entry.name}`} onClick={() => deleteCatalogEntry(s, entry.id)}>
            <FontAwesomeIcon icon={faRotateLeft} />
          </button>
        )}
        {origin === 'local' && (
          <button
            type="button"
            className="gl-btn gl-btn-small gl-btn-icon gl-btn-danger"
            aria-label={`Delete ${entry.name}`}
            onClick={() => confirm(`Delete ${entry.name}? Vehicles using it will show it as missing.`) && deleteCatalogEntry(s, entry.id)}
          >
            <FontAwesomeIcon icon={faTrash} />
          </button>
        )}
      </div></td>
    );
  };

  /** The form takes the entry's place in the table; a new entry gets the top row. */
  const editRow = (columns: number, form: ReactNode) => (
    <tr className="gl-edit-row"><td colSpan={columns}>{form}</td></tr>
  );

  const saveItem = (item: CatalogItem) => { saveCatalogEntry('items', item); done(); };

  /** Perks under a heading per class, as in the rulebook. Those outside any class come last. */
  const perkGroups = [...catalog.perkClasses, undefined]
    .map(perkClass => ({
      name: perkClass ?? 'No class',
      perks: catalog.perks.filter(p => (p.class || undefined) === perkClass).sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter(group => group.perks.length > 0);

  /** Columns run in the rulebook's order, so entries can be checked against it. */
  const itemTable = (weapons: boolean) => {
    const columns = weapons ? 8 : 6;
    // Homebrew vehicle rules and sponsor bonuses have no table of their own, so they follow the upgrades.
    // A sponsor's own items are listed with the sponsor, unless that sponsor is gone.
    const items = catalog.items
      .filter(i => (i.kind === 'weapon') === weapons && !catalog.sponsors.some(s => s.id === i.sponsorId))
      .sort((a, b) => itemKinds.indexOf(a.kind) - itemKinds.indexOf(b.kind) || a.name.localeCompare(b.name));

    return (
      <table className="gl-table">
        <thead>
          <tr>
            <th>{weapons ? 'Weapon' : 'Upgrade'}</th>
            {weapons && <><th>Range</th><th>Attack dice</th></>}
            <th>Special rules</th>
            <th>Build slots</th>
            <th>Cans</th>
            <th>Sponsor</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {editing === NEW && editRow(columns, <CatalogItemForm defaultKind={weapons ? 'weapon' : 'upgrade'} onCancel={done} onSave={saveItem} />)}
          {items.map(i => (
            <Fragment key={i.id}>
              {editing === i.id ? editRow(columns, <CatalogItemForm initial={i} onCancel={done} onSave={saveItem} />) : (
                <tr>
                  <td>
                    {i.name}
                    {i.kind !== 'weapon' && i.kind !== 'upgrade' && <span className="gl-tag">{lineKindNames[i.kind]}</span>}
                    {i.note && <div className="gl-table-sub">{i.note}</div>}
                  </td>
                  {weapons && <><td>{i.range ?? '—'}</td><td>{i.attack ?? '—'}</td></>}
                  <td>{specialRules(i) || '—'}</td>
                  <td>{i.slots}</td>
                  <td>{i.cost}</td>
                  <td>{i.mishkinOnly && 'Mishkin only'}</td>
                  {rowActions('items', i)}
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <section>
      <div className="gl-toolbar">
        <h2><KindIcon kind={tabIcons[tab]} title={tabNames[tab]} /> {tabNames[tab]} Catalog</h2>
        <div className="gl-chips" role="tablist">
          {tabs.map(t => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => { setTab(t); done(); }}>
              {tabNames[t]}
            </button>
          ))}
        </div>
        {!editing && (
          <button type="button" className="gl-btn gl-btn-primary" onClick={() => setEditing(NEW)}>
            <FontAwesomeIcon icon={faPlus} /> Add
          </button>
        )}
      </div>
      <p className="gl-hint">
        Editing a rulebook or shared entry saves your version on this device. Export it from the Share tab to make it official.
      </p>

      <div className="gl-table-wrap">
        {(tab === 'weapons' || tab === 'upgrades') && itemTable(tab === 'weapons')}

        {tab === 'perks' && (
          <table className="gl-table">
            <thead><tr><th>Perk</th><th>Cans</th><th /></tr></thead>
            {editing === NEW && (
              <tbody>{editRow(3, <PerkForm onCancel={done} onSave={e => { saveCatalogEntry('perks', e); done(); }} />)}</tbody>
            )}
            {perkGroups.map(({ name, perks }) => (
              <tbody key={name}>
                <tr className="gl-group-row"><th colSpan={3} scope="rowgroup">{name}</th></tr>
                {perks.map(p => (
                  <Fragment key={p.id}>
                    {editing === p.id ? editRow(3, <PerkForm initial={p} onCancel={done} onSave={e => { saveCatalogEntry('perks', e); done(); }} />) : (
                      <tr>
                        <td>{p.name}<div className="gl-table-sub">{p.description}</div></td>
                        <td>{p.cost}</td>
                        {rowActions('perks', p)}
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            ))}
          </table>
        )}

        {tab === 'vehicleTypes' && (
          <table className="gl-table">
            <thead><tr><th>Type</th><th>Weight</th><th>Hull</th><th>Handling</th><th>Gear</th><th>Crew</th><th>Slots</th><th>Cans</th><th /></tr></thead>
            <tbody>
              {editing === NEW && editRow(9, <VehicleTypeForm onCancel={done} onSave={e => { saveCatalogEntry('vehicleTypes', e); done(); }} />)}
              {catalog.vehicleTypes.map(t => (
                <Fragment key={t.id}>
                  {editing === t.id ? editRow(9, <VehicleTypeForm initial={t} onCancel={done} onSave={e => { saveCatalogEntry('vehicleTypes', e); done(); }} />) : (
                    <tr>
                      <td>{t.name}{t.restricted && <span className="gl-tag">restricted</span>}<div className="gl-table-sub">{t.specials?.join(', ')}</div></td>
                      <td>{t.weight}</td><td>{t.hull}</td><td>{t.handling}</td><td>{t.maxGear}</td><td>{t.crew}</td><td>{t.slots}</td><td>{t.cost}</td>
                      {rowActions('vehicleTypes', t)}
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        )}

        {tab === 'sponsors' && (
          <table className="gl-table">
            <thead><tr><th>Sponsor</th><th>Perk classes</th><th>Sponsor perks</th><th /></tr></thead>
            <tbody>
              {editing === NEW && editRow(4, <SponsorForm onCancel={done} onSave={e => { saveCatalogEntry('sponsors', e); done(); }} />)}
              {listedSponsors.map(s => (
                <Fragment key={s.id}>
                  {editing === s.id ? editRow(4, <SponsorForm initial={s} onCancel={done} onSave={e => { saveCatalogEntry('sponsors', e); done(); }} />) : (
                    <tr>
                      <td>{s.name}{s.description && <div className="gl-table-sub">{s.description}</div>}</td>
                      <td>{s.perkClasses.join(', ')}</td>
                      <td><ul className="gl-table-list">{s.notes.map(n => <li key={n}>{n}</li>)}</ul></td>
                      {rowActions('sponsors', s)}
                    </tr>
                  )}
                  {catalog.items.filter(i => i.sponsorId === s.id).map(i => (
                    <Fragment key={i.id}>
                      {editing === i.id ? editRow(4, <CatalogItemForm initial={i} onCancel={done} onSave={saveItem} />) : (
                        <tr>
                          <td className="gl-sponsor-item"><KindIcon kind={i.kind} /> {i.name}</td>
                          <td>{i.cost} cans, {slotsText(i.slots)}</td>
                          <td>
                            {[i.attack, i.range, specialRules(i)].filter(Boolean).join(', ')}
                            {i.note && <div className="gl-table-sub">{i.note}</div>}
                          </td>
                          {rowActions('items', i)}
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
