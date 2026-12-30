import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft, faBullhorn, faDice, faDroplet, faFire, faLightbulb, faPlus, faRotateLeft, faSkull, faTriangleExclamation, faWrench, faXmark,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  conditionNames, conditions, type Condition, type PerkClass, type PerkEntry, type PlaySession, type Team, type Vehicle, type VehiclePlayState,
} from '../../../../types/gaslands-types';
import { wipeoutHazards } from '../../../../data/gaslands/gaslands-catalog';
import { useGarage } from '../garage/garage-context';
import { newId, teamStats, vehicleStats, type ResolvedItem, type VehicleStats } from '../lib/gaslands-rules';
import { glBase, teamStyleVars } from '../lib/gaslands-style';
import { readJSON, storageKeys, writeJSON } from '../lib/gaslands-storage';
import { KindIcon, Stepper } from '../components/bits';
import CardGrid from '../components/CardGrid';
import { HullPips } from '../components/UnitCard';

const conditionIcons: Record<Condition, IconDefinition> = { 'on-fire': faFire, glued: faDroplet, wrecked: faSkull };

const freshVehicleState = (): VehiclePlayState => ({ damage: 0, gear: 1, hazards: 0, ammoSpent: {}, conditions: [], note: '' });

const freshSession = (team: Team): PlaySession => ({
  teamId: team.id,
  startedAt: new Date().toISOString(),
  vehicles: Object.fromEntries(team.vehicleIds.map(id => [id, freshVehicleState()])),
  counters: [{ id: 'audience', name: 'Audience Votes', value: 0 }],
});

/** Gears on the dashboard. Ones past a vehicle's max are shown but can't be picked. */
const topGear = 6;

/** The second line under an item: attack, range and anything else worth knowing mid-match. */
const itemDetails = ({ item, line }: ResolvedItem) =>
  [
    item?.attack,
    item?.range,
    item?.crewFired && 'crew fired',
    item?.electrical && 'electrical',
    line.note ?? ((item?.kind === 'weapon' || item?.sponsorId) && item.note),
  ].filter(Boolean).join(' · ');

/** Tap pip n to leave n shots; tap the last full pip to spend it. */
function AmmoPips({ ammo, spent, onSpent }: { ammo: number; spent: number; onSpent: (spent: number) => void }) {
  const left = Math.max(0, ammo - spent);
  return (
    <div className="gl-ammo" role="group" aria-label={`${left} of ${ammo} ammo left`}>
      {Array.from({ length: ammo }, (_, i) => (
        <button
          key={i}
          type="button"
          className={`gl-ammo-pip ${i < left ? 'gl-ammo-full' : ''}`}
          aria-label={i < left ? `Spend down to ${i} left` : `Reload to ${i + 1} left`}
          onClick={() => onSpent(i < left ? ammo - i : ammo - (i + 1))}
        />
      ))}
      <span className="gl-ammo-left">{left} left</span>
    </div>
  );
}

interface PerkRollProps {
  /** The perk doing the rolling, e.g. Whizbang. */
  source: string;
  perkClass: PerkClass;
  /** What can be rolled, in rulebook order, so the numbers match a real die. */
  options: PerkEntry[];
  perkId?: string;
  onPick: (perkId: string | undefined) => void;
}

/** Rolls this match's random perk, or takes the result of a die rolled at the table. */
function PerkRoll({ source, perkClass, options, perkId, onPick }: PerkRollProps) {
  const picked = options.find(p => p.id === perkId);
  return (
    <div className={`gl-perk-roll ${picked ? '' : 'gl-perk-roll-needed'}`}>
      <select aria-label={`${perkClass} perk from ${source}`} value={picked?.id ?? ''} onChange={e => onPick(e.target.value || undefined)}>
        <option value="">Roll or pick a {perkClass} perk</option>
        {options.map((p, i) => <option key={p.id} value={p.id}>{i + 1}. {p.name}</option>)}
      </select>
      <button
        type="button"
        className="gl-btn"
        disabled={!options.length}
        aria-label={`${picked ? 'Reroll' : 'Roll'} ${perkClass} perk from ${source}`}
        onClick={() => onPick(options[Math.floor(Math.random() * options.length)].id)}
      >
        <FontAwesomeIcon icon={faDice} /> {picked ? 'Reroll' : 'Roll'}
      </button>
      {picked?.description && <small>{picked.description}</small>}
    </div>
  );
}

interface PlayCardProps {
  vehicle: Vehicle;
  /** Every perk in the catalog, for the ones rolled at the start of a match. */
  perks: PerkEntry[];
  stats: VehicleStats;
  state: VehiclePlayState;
  onChange: (patch: Partial<VehiclePlayState>) => void;
}

function PlayCard({ vehicle, perks, stats, state, onChange }: PlayCardProps) {
  const destroyed = state.damage >= stats.hull && stats.hull > 0;
  const wrecked = destroyed || state.conditions.includes('wrecked');
  const wipeout = state.hazards >= wipeoutHazards;
  const toggle = (c: Condition) =>
    onChange({ conditions: state.conditions.includes(c) ? state.conditions.filter(x => x !== c) : [...state.conditions, c] });

  return (
    <article id={`play-${vehicle.id}`} className={`gl-play-card ${wrecked ? 'gl-wrecked' : ''} ${state.conditions.includes('on-fire') ? 'gl-burning' : ''}`}>
      <header className="gl-play-card-head">
        <div>
          <h3>{vehicle.name}</h3>
          <div className="gl-play-sub">
            {[stats.type?.name, ...(vehicle.livery ?? []), stats.type?.weight, ...(vehicle.roles ?? [])].filter(Boolean).join(' · ')}
          </div>
        </div>
        <div className="gl-play-cans"><span>Cans</span><strong>{stats.cost}</strong></div>
        <dl className="gl-play-fixed">
          <div><dt>Handling</dt><dd>{stats.handling}</dd></div>
          <div><dt>Crew</dt><dd>{stats.crew}</dd></div>
        </dl>
      </header>

      {wrecked && <div className="gl-banner gl-banner-wrecked"><FontAwesomeIcon icon={faSkull} /> Wrecked</div>}

      <div className="gl-play-block">
        <Stepper label="Damage" value={state.damage} max={stats.hull} suffix={`/ ${stats.hull}`} onChange={damage => onChange({ damage })} className="gl-stepper-damage" />
        <HullPips hull={stats.hull} damage={state.damage} onSetDamage={damage => onChange({ damage })} />
      </div>

      <div className="gl-play-block">
        <div className="gl-play-label">Gear <small>(max {stats.maxGear})</small></div>
        <div className="gl-gears" role="radiogroup" aria-label="Current gear">
          {Array.from({ length: Math.max(topGear, stats.maxGear) }, (_, i) => i + 1).map(g => (
            <button
              key={g}
              type="button"
              role="radio"
              aria-checked={state.gear === g}
              disabled={g > stats.maxGear}
              className={state.gear === g ? 'active' : ''}
              onClick={() => onChange({ gear: g })}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className={`gl-play-block gl-play-hazards ${wipeout ? 'gl-wipeout' : ''}`}>
        <Stepper label="Hazards" value={state.hazards} onChange={hazards => onChange({ hazards })} />
        <div className="gl-hazard-track" aria-hidden>
          {Array.from({ length: wipeoutHazards }, (_, i) => (
            <span key={i} className={i < state.hazards ? 'on' : ''} />
          ))}
        </div>
        {wipeout && <div className="gl-banner gl-banner-wipeout"><FontAwesomeIcon icon={faTriangleExclamation} /> Wipeout!</div>}
      </div>

      {(stats.lines.length > 0 || !!stats.type?.specials?.length) && (
        <ul className="gl-play-items">
          {stats.lines.map(l => (
            <li key={l.line.uid}>
              <div className="gl-play-item-name">
                <KindIcon kind={l.kind} />
                <span>{l.name}</span>
                {itemDetails(l) && <small>{itemDetails(l)}</small>}
              </div>
              {l.ammo !== undefined && (
                <AmmoPips
                  ammo={l.ammo}
                  spent={state.ammoSpent[l.line.uid] ?? 0}
                  onSpent={spent => onChange({ ammoSpent: { ...state.ammoSpent, [l.line.uid]: spent } })}
                />
              )}
              {l.perk?.rollsClass && (
                <PerkRoll
                  source={l.name}
                  perkClass={l.perk.rollsClass}
                  options={perks.filter(p => p.class === l.perk?.rollsClass)}
                  perkId={state.rolledPerks?.[l.line.uid]}
                  onPick={perkId => {
                    const rolledPerks = { ...state.rolledPerks };
                    if (perkId) rolledPerks[l.line.uid] = perkId;
                    else delete rolledPerks[l.line.uid];
                    onChange({ rolledPerks });
                  }}
                />
              )}
            </li>
          ))}
          {!!stats.type?.specials?.length && (
            <li><div className="gl-play-item-name"><KindIcon kind="special" /><span>{stats.type.specials.join(' · ')}</span></div></li>
          )}
        </ul>
      )}

      <div className="gl-play-foot">
        <div className="gl-conditions" role="group" aria-label="Conditions">
          {conditions.map(c => (
            <button key={c} type="button" aria-pressed={state.conditions.includes(c)} className={`gl-condition gl-condition-${c}`} onClick={() => toggle(c)}>
              <FontAwesomeIcon icon={conditionIcons[c]} /> {conditionNames[c]}
            </button>
          ))}
        </div>
  
        <textarea
          className="gl-play-note"
          rows={1}
          placeholder="Notes: stuck in glue, owes a hazard, etc."
          value={state.note}
          onChange={e => onChange({ note: e.target.value })}
        />
      </div>
    </article>
  );
}

/** Asks the browser to keep the screen on during a match, where supported. */
function useWakeLock(on: boolean) {
  const lock = useRef<WakeLockSentinel | null>(null);
  useEffect(() => {
    if (!on || !('wakeLock' in navigator)) return;
    let cancelled = false;
    const request = () =>
      navigator.wakeLock.request('screen').then(l => {
        if (cancelled) l.release();
        else lock.current = l;
      }).catch(() => { /* denied or unsupported: the screen just sleeps as usual */ });
    request();
    // Locks drop when the tab is hidden; take it again on return
    const onVisible = () => document.visibilityState === 'visible' && request();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      lock.current?.release();
      lock.current = null;
    };
  }, [on]);
}

export default function PlayView() {
  const { teamId = '' } = useParams();
  const { teams, vehicles, catalog } = useGarage();
  const team = teams.find(t => t.id === teamId);
  const [session, setSession] = useState<PlaySession | null>(() =>
    team ? readJSON<PlaySession | null>(storageKeys.play(team.id), null) ?? freshSession(team) : null,
  );
  const [awake, setAwake] = useState(false);
  const [newCounter, setNewCounter] = useState('');
  useWakeLock(awake);

  useEffect(() => {
    if (session) writeJSON(storageKeys.play(session.teamId), session);
  }, [session]);

  if (!team || !session) {
    return <p className="gl-empty-state">That team isn't in the garage. <Link to={glBase}>Back to teams</Link></p>;
  }

  const stats = teamStats(team, vehicles, catalog);
  const sponsor = stats.sponsor;
  const stateOf = (id: string) => session.vehicles[id] ?? freshVehicleState();
  const patchVehicle = (id: string, patch: Partial<VehiclePlayState>) =>
    setSession(prev => prev && ({ ...prev, vehicles: { ...prev.vehicles, [id]: { ...(prev.vehicles[id] ?? freshVehicleState()), ...patch } } }));
  const setCounters = (counters: PlaySession['counters']) => setSession(prev => prev && ({ ...prev, counters }));

  const rows = stats.vehicles.map(v => ({ vehicle: v, stats: vehicleStats(v, catalog, team.sponsorId), state: stateOf(v.id) }));

  return (
    <section className="gl-play" style={teamStyleVars(team.style)}>
      <header className="gl-play-bar">
        <Link className="gl-btn gl-btn-icon" to={`${glBase}/teams/${team.id}`} aria-label="Back to team"><FontAwesomeIcon icon={faArrowLeft} /></Link>
        <h2 className="gl-team-name">{team.name}</h2>
        <span className="gl-play-bar-cans">{stats.cost} cans</span>
        <button
          type="button"
          className={`gl-btn gl-btn-icon ${awake ? 'active' : ''}`}
          aria-pressed={awake}
          title="Keep the screen on"
          aria-label="Keep the screen on"
          onClick={() => setAwake(a => !a)}
        >
          <FontAwesomeIcon icon={faLightbulb} />
        </button>
        <button
          type="button"
          className="gl-btn gl-btn-icon"
          title="New match"
          aria-label="Reset for a new match"
          onClick={() => confirm('Reset damage, gear, hazards, ammo, rolled perks and counters for a new match?') && setSession(freshSession(team))}
        >
          <FontAwesomeIcon icon={faRotateLeft} />
        </button>
        <Link className="gl-btn gl-btn-icon gl-btn-workshop" to={`${glBase}/teams/${team.id}`} title="Workshop" aria-label="Open in the workshop">
          <FontAwesomeIcon icon={faWrench} />
        </Link>
      </header>

      <nav className="gl-play-jump" aria-label="Jump to vehicle">
        {rows.map(({ vehicle, stats: vs, state }) => {
          const left = Math.max(0, vs.hull - state.damage);
          const dead = left === 0 || state.conditions.includes('wrecked');
          return (
            <a key={vehicle.id} href={`#play-${vehicle.id}`} className={dead ? 'gl-dead' : ''} onClick={e => {
              e.preventDefault(); // or every jump adds a step to the back button
              document.getElementById(`play-${vehicle.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}>
              <span className="gl-jump-name">{dead && <FontAwesomeIcon icon={faSkull} />} {vehicle.name}</span>
              <span className="gl-jump-bar"><span style={{ width: `${vs.hull ? (left / vs.hull) * 100 : 0}%` }} /></span>
              <span className="gl-jump-meta">G{state.gear} · {left}/{vs.hull}{state.hazards ? ` · ⚠${state.hazards}` : ''}</span>
            </a>
          );
        })}
      </nav>

      <div className="gl-play-counters">
        {session.counters.map(c => (
          <div key={c.id} className="gl-counter">
            <FontAwesomeIcon icon={c.id === 'audience' ? faBullhorn : faPlus} className="gl-counter-icon" />
            <Stepper label={c.name} value={c.value} min={-99} onChange={value => setCounters(session.counters.map(x => (x.id === c.id ? { ...x, value } : x)))} />
            {c.id !== 'audience' && (
              <button type="button" className="gl-btn gl-btn-icon gl-btn-small" aria-label={`Remove ${c.name}`} onClick={() => setCounters(session.counters.filter(x => x.id !== c.id))}>
                <FontAwesomeIcon icon={faXmark} />
              </button>
            )}
          </div>
        ))}
        <form
          className="gl-counter-add"
          onSubmit={e => {
            e.preventDefault();
            if (!newCounter.trim()) return;
            setCounters([...session.counters, { id: newId('counter'), name: newCounter.trim(), value: 0 }]);
            setNewCounter('');
          }}
        >
          <input placeholder="Add a counter (e.g. Kills)" value={newCounter} onChange={e => setNewCounter(e.target.value)} />
          <button type="submit" className="gl-btn gl-btn-small" aria-label="Add counter"><FontAwesomeIcon icon={faPlus} /></button>
        </form>
      </div>

      {sponsor && (
        <details className="gl-panel gl-play-sponsor">
          <summary>{sponsor.name}: {sponsor.perkClasses.join(' & ')}</summary>
          <ul>{sponsor.notes.map(n => <li key={n}>{n}</li>)}</ul>
        </details>
      )}

      <CardGrid
        className="gl-play-cards"
        vehicles={stats.vehicles}
        placements={team.style?.placements}
        empty={<p className="gl-empty-state">This team has nothing on the starting line. <Link to={`${glBase}/teams/${team.id}`}>Line some up</Link></p>}
      >
        {(vehicle, i) => (
          <PlayCard vehicle={vehicle} perks={catalog.perks} stats={rows[i].stats} state={rows[i].state} onChange={patch => patchVehicle(vehicle.id, patch)} />
        )}
      </CardGrid>
    </section>
  );
}
