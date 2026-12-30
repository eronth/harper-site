import { useState } from 'react';
import {
  itemKinds, lineKindNames, weights,
  type CatalogItem, type ItemKind, type PerkClass, type PerkEntry, type Sponsor, type VehicleType, type Weight, type WeaponRange,
} from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { DescriptorInput, OptionalNumber, RequiredNumber } from './bits';
import { slugify } from '../lib/gaslands-rules';

const ranges: WeaponRange[] = ['short', 'medium', 'long', 'double', 'small burst', 'large burst', 'dropped', 'double/dropped', 'special'];

/** A readable id that doesn't clash with anything already in the catalog. */
function useFreshId() {
  const { catalog } = useGarage();
  return (name: string, existing?: string) => {
    if (existing) return existing;
    const taken = new Set([...catalog.items, ...catalog.perks, ...catalog.vehicleTypes, ...catalog.sponsors].map(e => e.id));
    const base = `custom-${slugify(name)}`;
    let id = base;
    for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
    return id;
  };
}

interface FormProps<T> {
  initial?: T;
  onSave: (entry: T) => void;
  onCancel: () => void;
}

function FormButtons({ onCancel, canSave }: { onCancel: () => void; canSave: boolean }) {
  return (
    <div className="gl-form-buttons">
      <button type="button" className="gl-btn" onClick={onCancel}>Cancel</button>
      <button type="submit" className="gl-btn gl-btn-primary" disabled={!canSave}>Save to catalog</button>
    </div>
  );
}

interface CatalogItemFormProps extends FormProps<CatalogItem> {
  /** What a new entry starts out as. */
  defaultKind?: ItemKind;
  defaultName?: string;
}

export function CatalogItemForm({ initial, onSave, onCancel, defaultKind = 'weapon', defaultName = '' }: CatalogItemFormProps) {
  const { visibleSponsors } = useGarage();
  const freshId = useFreshId();
  const [item, setItem] = useState<CatalogItem>(
    initial ?? { id: '', kind: defaultKind, name: defaultName, cost: 0, slots: defaultKind === 'weapon' || defaultKind === 'upgrade' ? 1 : 0 },
  );
  const set = (patch: Partial<CatalogItem>) => setItem(prev => ({ ...prev, ...patch }));
  // Weapon fields are hidden on other kinds, but a leftover "crew fired" would still count against the crew
  const setKind = (kind: ItemKind) =>
    set({ kind, ...(kind !== 'weapon' && { range: undefined, attack: undefined, crewFired: undefined }) });

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        onSave({ ...item, name: item.name.trim(), id: freshId(item.name, initial?.id) });
      }}
    >
      {/* Fields run in the rulebook's order, matching the catalog tables. */}
      <div className="gl-form-grid">
        <label>Type
          <select value={item.kind} onChange={e => setKind(e.target.value as ItemKind)}>
            {itemKinds.map(k => <option key={k} value={k}>{lineKindNames[k]}</option>)}
          </select>
        </label>
        <label className="gl-span-2">Name
          <input required value={item.name} onChange={e => set({ name: e.target.value })} />
        </label>

        {item.kind === 'weapon' && <>
          <label>Range
            <select value={item.range ?? ''} onChange={e => set({ range: (e.target.value || undefined) as WeaponRange | undefined })}>
              <option value="">—</option>
              {ranges.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </label>
          <label>Attack dice
            <input value={item.attack ?? ''} placeholder="e.g. 3D6" onChange={e => set({ attack: e.target.value || undefined })} />
          </label>
        </>}

        <label>Ammo
          <OptionalNumber label="Ammo" value={item.ammo} placeholder="∞" onChange={ammo => set({ ammo })} />
        </label>

        {(item.kind === 'upgrade' || item.kind === 'sponsor' || item.kind === 'special') && <>
          <label>Hull ±<OptionalNumber label="Hull modifier" value={item.hullMod} placeholder={0} onChange={hullMod => set({ hullMod })} /></label>
          <label>Handling ±<OptionalNumber label="Handling modifier" value={item.handlingMod} placeholder={0} onChange={handlingMod => set({ handlingMod })} /></label>
          <label>Max gear ±<OptionalNumber label="Max gear modifier" value={item.gearMod} placeholder={0} onChange={gearMod => set({ gearMod })} /></label>
          <label>Crew ±<OptionalNumber label="Crew modifier" value={item.crewMod} placeholder={0} onChange={crewMod => set({ crewMod })} /></label>
        </>}

        {item.kind === 'weapon' && (
          <label className="gl-check">
            <input type="checkbox" checked={!!item.crewFired} onChange={e => set({ crewFired: e.target.checked || undefined })} /> Crew fired
          </label>
        )}
        {(item.kind === 'weapon' || item.kind === 'upgrade') && (
          <label className="gl-check">
            <input type="checkbox" checked={!!item.electrical} onChange={e => set({ electrical: e.target.checked || undefined })} /> Electrical
          </label>
        )}

        <label>Build slots
          <RequiredNumber value={item.slots} onChange={slots => set({ slots })} />
        </label>
        <label>Cans
          <RequiredNumber value={item.cost} onChange={cost => set({ cost })} />
        </label>
        <label>Sold by
          <select
            value={item.sponsorId ?? ''}
            onChange={e => set(e.target.value ? { sponsorId: e.target.value, mishkinOnly: undefined } : { sponsorId: undefined })}
          >
            <option value="">Main tables</option>
            {visibleSponsors(item.sponsorId).map(s => <option key={s.id} value={s.id}>{s.name} only</option>)}
          </select>
        </label>
        {!item.sponsorId && (item.kind === 'weapon' || item.kind === 'upgrade') && (
          <label className="gl-check">
            <input type="checkbox" checked={!!item.mishkinOnly} onChange={e => set({ mishkinOnly: e.target.checked || undefined })} /> Mishkin only
          </label>
        )}

        <label className="gl-span-all">Reminder (your own words)
          <input value={item.note ?? ''} onChange={e => set({ note: e.target.value || undefined })} />
        </label>
      </div>
      <FormButtons onCancel={onCancel} canSave={!!item.name.trim()} />
    </form>
  );
}

export function PerkForm({ initial, onSave, onCancel, defaultName = '' }: FormProps<PerkEntry> & { defaultName?: string }) {
  const { catalog } = useGarage();
  const freshId = useFreshId();
  const [perk, setPerk] = useState<PerkEntry>(initial ?? { id: '', name: defaultName, cost: 0, description: '' });
  const set = (patch: Partial<PerkEntry>) => setPerk(prev => ({ ...prev, ...patch }));

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        onSave({ ...perk, name: perk.name.trim(), description: perk.description.trim(), id: freshId(perk.name, initial?.id) });
      }}
    >
      <div className="gl-form-grid">
        <label className="gl-span-2">Name
          <input required value={perk.name} onChange={e => set({ name: e.target.value })} />
        </label>
        <label>Class
          <select value={perk.class ?? ''} onChange={e => set({ class: (e.target.value || undefined) as PerkClass | undefined })}>
            <option value="">None</option>
            {catalog.perkClasses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label>Cans
          <RequiredNumber value={perk.cost} onChange={cost => set({ cost })} />
        </label>
        <label className="gl-span-all">Description (your own words)
          <textarea rows={2} value={perk.description} onChange={e => set({ description: e.target.value })} />
        </label>
      </div>
      <FormButtons onCancel={onCancel} canSave={!!perk.name.trim()} />
    </form>
  );
}

export function VehicleTypeForm({ initial, onSave, onCancel }: FormProps<VehicleType>) {
  const freshId = useFreshId();
  const [type, setType] = useState<VehicleType>(
    initial ?? { id: '', name: '', weight: 'middleweight', hull: 10, handling: 3, maxGear: 5, crew: 2, slots: 2, cost: 12 },
  );
  const set = (patch: Partial<VehicleType>) => setType(prev => ({ ...prev, ...patch }));
  const num = (key: 'cost' | 'hull' | 'handling' | 'maxGear' | 'crew' | 'slots', label: string) => (
    <label>{label}
      <RequiredNumber value={type[key]} onChange={value => set({ [key]: value })} />
    </label>
  );

  return (
    <form onSubmit={e => { e.preventDefault(); onSave({ ...type, name: type.name.trim(), id: freshId(type.name, initial?.id) }); }}>
      <div className="gl-form-grid">
        <label className="gl-span-2">Name<input required value={type.name} onChange={e => set({ name: e.target.value })} /></label>
        <label>Weight
          <select value={type.weight} onChange={e => set({ weight: e.target.value as Weight })}>
            {weights.map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </label>
        {num('cost', 'Cans')}
        {num('hull', 'Hull')}
        {num('handling', 'Handling')}
        {num('maxGear', 'Max gear')}
        {num('crew', 'Crew')}
        {num('slots', 'Build slots')}
        <label className="gl-span-all">Vehicle rules (comma separated)
          <DescriptorInput value={type.specials} placeholder="e.g. All Terrain, Up and Over" onChange={specials => set({ specials })} />
        </label>
        <label className="gl-check gl-span-all">
          <input type="checkbox" checked={!!type.restricted} onChange={e => set({ restricted: e.target.checked || undefined })} />
          Restricted: only sponsors that allow it may field one
        </label>
      </div>
      <FormButtons onCancel={onCancel} canSave={!!type.name.trim()} />
    </form>
  );
}

const ammoMapToText = (map?: Record<number, number>) =>
  Object.entries(map ?? {}).map(([from, to]) => `${from}=${to}`).join(', ');

function textToAmmoMap(text: string): Record<number, number> | undefined {
  const map: Record<number, number> = {};
  for (const pair of text.split(',')) {
    const [from, to] = pair.split('=').map(s => Number(s.trim()));
    if (Number.isFinite(from) && Number.isFinite(to) && pair.includes('=')) map[from] = to;
  }
  return Object.keys(map).length ? map : undefined;
}

/** A sponsor mid-edit, which may not have both its perk classes picked yet. */
type SponsorDraft = Omit<Sponsor, 'perkClasses'> & { perkClasses: PerkClass[] };

export function SponsorForm({ initial, onSave, onCancel }: FormProps<Sponsor>) {
  const { catalog } = useGarage();
  const freshId = useFreshId();
  const [sponsor, setSponsor] = useState<SponsorDraft>(initial ?? { id: '', name: '', perkClasses: [], notes: [] });
  const [notesText, setNotesText] = useState((initial?.notes ?? []).join('\n'));
  const [ammoText, setAmmoText] = useState(ammoMapToText(initial?.rules?.ammoMap));
  const set = (patch: Partial<SponsorDraft>) => setSponsor(prev => ({ ...prev, ...patch }));
  const rules = sponsor.rules ?? {};
  const [firstClass, secondClass, ...extraClasses] = sponsor.perkClasses;
  const hasTwoClasses = !!firstClass && !!secondClass && !extraClasses.length;
  const toggle = <T,>(list: T[] | undefined, value: T) =>
    list?.includes(value) ? list.filter(v => v !== value) : [...(list ?? []), value];

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (!hasTwoClasses) return;
        onSave({
          ...sponsor,
          perkClasses: [firstClass, secondClass],
          name: sponsor.name.trim(),
          id: freshId(sponsor.name, initial?.id),
          notes: notesText.split('\n').map(s => s.trim()).filter(Boolean),
          rules: { ...rules, ammoMap: textToAmmoMap(ammoText) },
        });
      }}
    >
      <div className="gl-form-grid">
        <label className="gl-span-2">Name<input required value={sponsor.name} onChange={e => set({ name: e.target.value })} /></label>
        <fieldset className="gl-span-all">
          <legend>Perk classes (pick two)</legend>
          <div className="gl-check-row">
            {catalog.perkClasses.map(c => (
              <label key={c} className="gl-check">
                <input
                  type="checkbox"
                  checked={sponsor.perkClasses.includes(c)}
                  disabled={sponsor.perkClasses.length >= 2 && !sponsor.perkClasses.includes(c)}
                  onChange={() => set({ perkClasses: toggle(sponsor.perkClasses, c) })}
                /> {c}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="gl-span-all">Description
          <textarea rows={2} value={sponsor.description ?? ''} onChange={e => set({ description: e.target.value || undefined })} />
        </label>
        <label className="gl-span-all">Sponsor perks, one per line (your own words)
          <textarea rows={4} value={notesText} onChange={e => setNotesText(e.target.value)} />
        </label>
        <fieldset className="gl-span-2">
          <legend>Can't field</legend>
          <div className="gl-check-row">
            {weights.map(w => (
              <label key={w} className="gl-check">
                <input type="checkbox" checked={!!rules.bannedWeights?.includes(w)} onChange={() => set({ rules: { ...rules, bannedWeights: toggle(rules.bannedWeights, w) } })} /> {w}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="gl-span-2">
          <legend>May field (restricted)</legend>
          <div className="gl-check-row">
            {catalog.vehicleTypes.filter(t => t.restricted).map(t => (
              <label key={t.id} className="gl-check">
                <input type="checkbox" checked={!!rules.allowedRestricted?.includes(t.id)} onChange={() => set({ rules: { ...rules, allowedRestricted: toggle(rules.allowedRestricted, t.id) } })} /> {t.name}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="gl-span-2">Ammo rewrites
          <input value={ammoText} placeholder="e.g. 3=4" onChange={e => setAmmoText(e.target.value)} />
        </label>
        <label>Handling ±<OptionalNumber label="Handling modifier" value={rules.handlingMod} placeholder={0} onChange={handlingMod => set({ rules: { ...rules, handlingMod } })} /></label>
        <label>Max gear ±<OptionalNumber label="Max gear modifier" value={rules.gearMod} placeholder={0} onChange={gearMod => set({ rules: { ...rules, gearMod } })} /></label>
      </div>
      <FormButtons onCancel={onCancel} canSave={!!sponsor.name.trim() && hasTwoClasses} />
    </form>
  );
}
