import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { lineKindNames, lineKinds, type CatalogItem, type LineKind, type PerkEntry, type Sponsor, type VehicleType } from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { exclusiveSponsorId, findSponsor, printedPrice, slotsText } from '../lib/gaslands-rules';
import { KindIcon } from './bits';
import { CatalogItemForm, PerkForm } from './CatalogForms';

interface ItemPickerProps {
  /** The vehicle's sponsor: sets discounts and which sponsor-only items are on offer. */
  sponsor?: Sponsor;
  type?: VehicleType;
  onPick: (catalogId: string) => void;
}

/** Search-and-tap list of catalog items and perks, with a way to add a homebrew one on the spot. */
export default function ItemPicker({ sponsor, type, onPick }: ItemPickerProps) {
  const { catalog, saveCatalogEntry, visibleSponsors } = useGarage();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<LineKind | 'all'>('all');
  const [creating, setCreating] = useState(false);

  const q = query.trim().toLowerCase();
  const matches = (i: { kind: LineKind; name: string }) =>
    (kind === 'all' || i.kind === kind) && (!q || i.name.toLowerCase().includes(q));
  const banned = (i: CatalogItem) => !!sponsor?.rules?.bannedItems?.includes(i.id);
  const onOffer = (i: CatalogItem) => {
    if (banned(i)) return false;
    const onlyFor = exclusiveSponsorId(i);
    return !onlyFor || onlyFor === sponsor?.id;
  };
  // Named when a search finds nothing else, so nobody adds a custom copy of one
  const sellerHidden = (i: CatalogItem) => !!i.homebrew && !visibleSponsors().some(s => s.id === i.sponsorId);
  const offLimits = q ? catalog.items.filter(i => !onOffer(i) && !sellerHidden(i) && matches(i)) : [];
  const options = [
    ...catalog.items.filter(onOffer).map(i => {
      const { cost, slots } = printedPrice(i, sponsor, type);
      return {
        id: i.id, kind: i.kind as LineKind, name: i.name, cost,
        details: [
          i.attack, i.range, i.ammo !== undefined && `ammo ${i.ammo}`, slotsText(slots),
          i.onlyWeights && `${i.onlyWeights.join(' or ')} only`,
        ],
      };
    }),
    ...catalog.perks.map(p => ({ id: p.id, kind: 'perk' as LineKind, name: p.name, cost: p.cost, details: [p.class] })),
  ]
    .filter(matches)
    .sort((a, b) => lineKinds.indexOf(a.kind) - lineKinds.indexOf(b.kind) || a.name.localeCompare(b.name));

  const saved = (id: string) => {
    onPick(id);
    setCreating(false);
    setQuery('');
  };

  if (creating) {
    return (
      <div className="gl-picker">
        <h4>New catalog entry</h4>
        {kind === 'perk' ? (
          <PerkForm
            initial={q ? { id: '', name: query.trim(), cost: 0, description: '' } : undefined}
            onCancel={() => setCreating(false)}
            onSave={(entry: PerkEntry) => { saveCatalogEntry('perks', entry); saved(entry.id); }}
          />
        ) : (
          <CatalogItemForm
            defaultKind={kind === 'all' ? 'weapon' : kind}
            initial={q ? { id: '', kind: kind === 'all' ? 'weapon' : kind, name: query.trim(), cost: 0, slots: 0 } : undefined}
            onCancel={() => setCreating(false)}
            onSave={(entry: CatalogItem) => { saveCatalogEntry('items', entry); saved(entry.id); }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="gl-picker">
      <div className="gl-picker-filters">
        <input type="search" placeholder="Search weapons, upgrades, perks…" value={query} onChange={e => setQuery(e.target.value)} />
        <div className="gl-chips" role="group" aria-label="Filter by type">
          <button type="button" className={kind === 'all' ? 'active' : ''} onClick={() => setKind('all')}>All</button>
          {lineKinds.map(k => (
            <button key={k} type="button" className={kind === k ? 'active' : ''} onClick={() => setKind(k)}>
              <KindIcon kind={k} /> {lineKindNames[k]}
            </button>
          ))}
        </div>
      </div>
      <ul className="gl-picker-list">
        {options.map(i => (
          <li key={i.id}>
            <button type="button" onClick={() => onPick(i.id)}>
              <KindIcon kind={i.kind} />
              <span className="gl-picker-name">{i.name}</span>
              <span className="gl-picker-meta">
                {i.details.map(d => d && <span key={d}>{d}</span>)}
                <strong>{i.cost} cans</strong>
              </span>
            </button>
          </li>
        ))}
        {!options.length && !offLimits.length && <li className="gl-empty">Nothing matches. Add it as a custom entry below.</li>}
        {!options.length && offLimits.map(i => {
          if (banned(i)) return <li key={i.id} className="gl-empty">{sponsor?.name} can't take {i.name}.</li>;
          const onlyFor = exclusiveSponsorId(i);
          return <li key={i.id} className="gl-empty">{i.name} is only for {findSponsor(catalog, onlyFor)?.name ?? onlyFor} vehicles.</li>;
        })}
      </ul>
      <button type="button" className="gl-btn gl-btn-small" onClick={() => setCreating(true)}>
        <FontAwesomeIcon icon={faPlus} /> Custom {kind === 'all' ? 'item' : lineKindNames[kind].toLowerCase()}{q ? ` "${query.trim()}"` : ''}
      </button>
    </div>
  );
}
