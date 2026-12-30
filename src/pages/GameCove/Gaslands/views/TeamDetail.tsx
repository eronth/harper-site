import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowLeft, faArrowRight, faArrowTurnDown, faCheck, faFileExport, faFlagCheckered, faPen, faPlus, faRotateLeft, faTableCells, faTrash, faWrench, faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { owners, ownerNames, teamSlotNames, teamSlots, type Owner, type Team, type TeamSlot, type Vehicle } from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { addToTeam, defaultPretitle, placeCard, removeFromTeam, setTeamSlot, teamJoinProblem, teamStats, vehicleStats } from '../lib/gaslands-rules';
import { accentSwatches, defaultAccent, glBase, teamStyleVars } from '../lib/gaslands-style';
import { useTeamDrop } from '../lib/use-team-drop';
import { bundleGarage, exportFilename } from '../lib/gaslands-export';
import { downloadText, toExport } from '../lib/gaslands-storage';
import { OriginBadge, OwnerBadge, Stepper, Warnings } from '../components/bits';
import CardGrid from '../components/CardGrid';
import FontPicker from '../components/FontPicker';
import UnitCard from '../components/UnitCard';

function SponsorSheet({ sponsorId }: { sponsorId: string | null }) {
  const { catalog } = useGarage();
  const sponsor = catalog.sponsors.find(s => s.id === sponsorId);
  if (!sponsor) return null;
  const sells = catalog.items.filter(i => i.sponsorId === sponsor.id);
  return (
    <div className="gl-sponsor-sheet">
      <div className="gl-sponsor-head">
        <strong>Sponsor: {sponsor.name}</strong>
        <span>Perks: {sponsor.perkClasses.join(' and ') || '—'}</span>
      </div>
      {sponsor.description && <p className="gl-hint">{sponsor.description}</p>}
      {sponsor.notes.length > 0 && <ul>{sponsor.notes.map(n => <li key={n}>{n}</li>)}</ul>}
      {sells.length > 0 && <p className="gl-hint">Can buy: {sells.map(i => `${i.name} (${i.cost})`).join(', ')}</p>}
    </div>
  );
}

interface RosterSectionProps {
  team: Team;
  slot: TeamSlot;
  vehicles: Vehicle[];
  /** Cards show layout controls instead of their usual buttons. */
  arranging: boolean;
  onProblem: (message: string) => void;
}

/** One slot's vehicles: a drop target whose cards can be reordered, dragged or tapped across to the other slot. */
function RosterSection({ team, slot, vehicles, arranging, onProblem }: RosterSectionProps) {
  const { catalog, saveTeam } = useGarage();
  const drop = useTeamDrop(team, onProblem, slot);
  const cans = vehicles.reduce((total, v) => total + vehicleStats(v, catalog, team.sponsorId).cost, 0);
  const onLine = slot === 'line';

  // Trade places with the neighbor on screen; in vehicleIds the other slot's cars may sit between them
  const swap = (a: string, b: string) =>
    saveTeam({ ...team, vehicleIds: team.vehicleIds.map(id => (id === a ? b : id === b ? a : id)) });

  return (
    <section className={`gl-slot gl-slot-${slot}`}>
      <header className="gl-slot-head">
        <h4>{teamSlotNames[slot]}</h4>
        <span className="gl-hint">
          {vehicles.length} vehicle{vehicles.length === 1 ? '' : 's'} · {cans} cans{onLine ? '' : ', not counted'}
        </span>
      </header>
      <CardGrid
        className={`gl-unit-grid gl-roster ${drop.over ? 'gl-drop-over' : ''}`}
        {...drop.handlers}
        vehicles={vehicles}
        placements={team.style?.placements}
        showGaps={arranging}
        empty={
          <p className="gl-empty-state">
            {onLine ? 'Nothing on the starting line. Add a vehicle, or bring one over from the pits.' : 'The pits are empty. Vehicles here stay on the team but sit out the match.'}
          </p>
        }
      >
        {(v, i) => {
          const { gapBefore = 0, gapAfter = 0, endsRow = false } = team.style?.placements?.[v.id] ?? {};
          return (
            <UnitCard vehicle={v} teamSponsorId={team.sponsorId} draggable>
              {arranging && (
                <div className="gl-arrange-gaps">
                  <Stepper label="Gap before" value={gapBefore} onChange={n => saveTeam(placeCard(team, v.id, { gapBefore: n || undefined }))} />
                  <Stepper label="Gap after" value={gapAfter} onChange={n => saveTeam(placeCard(team, v.id, { gapAfter: n || undefined }))} />
                </div>
              )}
              <button type="button" className="gl-btn gl-btn-small gl-btn-icon" aria-label="Move earlier" disabled={i === 0} onClick={() => swap(v.id, vehicles[i - 1].id)}>
                <FontAwesomeIcon icon={faArrowLeft} />
              </button>
              <button type="button" className="gl-btn gl-btn-small gl-btn-icon" aria-label="Move later" disabled={i === vehicles.length - 1} onClick={() => swap(v.id, vehicles[i + 1].id)}>
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
              {arranging ? (
                <button
                  type="button"
                  className={`gl-btn gl-btn-small ${endsRow ? 'active' : ''}`}
                  aria-pressed={endsRow}
                  onClick={() => saveTeam(placeCard(team, v.id, { endsRow: !endsRow || undefined }))}
                >
                  <FontAwesomeIcon icon={faArrowTurnDown} rotation={90} /> End row here
                </button>
              ) : (
                <>
                  <Link className="gl-btn gl-btn-small" to={`${glBase}/vehicles/${v.id}?team=${team.id}`}><FontAwesomeIcon icon={faPen} /> Edit</Link>
                  <button type="button" className="gl-btn gl-btn-small" onClick={() => saveTeam(setTeamSlot(team, v.id, onLine ? 'pits' : 'line'))}>
                    <FontAwesomeIcon icon={onLine ? faWrench : faFlagCheckered} /> {onLine ? 'To the pits' : 'To the line'}
                  </button>
                  <button type="button" className="gl-btn gl-btn-small" title="Take it off the team. It stays in the motor pool." onClick={() => saveTeam(removeFromTeam(team, v.id))}>
                    <FontAwesomeIcon icon={faXmark} /> Off team
                  </button>
                </>
              )}
            </UnitCard>
          );
        }}
      </CardGrid>
    </section>
  );
}

export default function TeamDetail() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const garage = useGarage();
  const { catalog, vehicles, visible } = garage;
  const [problem, setProblem] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [arranging, setArranging] = useState(false);
  const [addSlot, setAddSlot] = useState<TeamSlot>('line');

  const team = garage.teams.find(t => t.id === teamId);

  if (!team) {
    return <p className="gl-empty-state">That team isn't in the garage. <Link to={glBase}>Back to teams</Link></p>;
  }

  const stats = teamStats(team, vehicles, catalog);
  const sponsorPretitle = defaultPretitle(stats.sponsor);
  const pretitle = team.pretitle ?? sponsorPretitle;
  const origin = garage.teamOrigin(team.id);
  const set = (patch: Partial<Team>) => garage.saveTeam({ ...team, ...patch });

  const exportTeam = () => {
    const data = bundleGarage([team], vehicles, garage.local.catalog);
    downloadText(exportFilename(team.name), JSON.stringify(toExport(data, garage.driver ?? undefined), null, 2));
  };

  const candidates = visible(vehicles).filter(v => !team.vehicleIds.includes(v.id));

  return (
    <section className="gl-team-detail" style={teamStyleVars(team.style)}>
      <div className="gl-team-banner">
        <h2 className="gl-team-name">
          {pretitle.trim() && <><span className="gl-team-pretitle">{pretitle}</span>{' '}</>}
          {team.name}
        </h2>
        <OwnerBadge owner={team.owner} />
        <OriginBadge origin={origin} />
        <div className="gl-team-banner-cans">
          <span className={team.cansLimit && stats.cost > team.cansLimit ? 'gl-over' : ''}>{stats.cost}</span>
          <small>{team.cansLimit ? ` / ${team.cansLimit}` : ''} cans</small>
        </div>
        <Link className="gl-btn gl-btn-primary" to={`${glBase}/play/${team.id}`}><FontAwesomeIcon icon={faFlagCheckered} /> Play</Link>
      </div>

      <Warnings warnings={stats.warnings} />
      {problem && (
        <div className="gl-toast" role="alert">
          {problem} <button type="button" className="gl-btn gl-btn-small" onClick={() => setProblem(null)}>OK</button>
        </div>
      )}

      <details className="gl-panel" open={!team.vehicleIds.length}>
        <summary>Team settings</summary>
        <div className="gl-form-grid">
          <label className="gl-span-2">Line above name
            {/* Matching the default stores nothing, so it goes back to following the sponsor */}
            <input
              value={pretitle}
              placeholder="none"
              onChange={e => set({ pretitle: e.target.value === sponsorPretitle ? undefined : e.target.value })}
            />
          </label>
          <label className="gl-span-2">Team name
            <input value={team.name} onChange={e => set({ name: e.target.value })} />
          </label>
          <label>Owner
            <select value={team.owner} onChange={e => set({ owner: e.target.value as Owner })}>
              {owners.map(o => <option key={o} value={o}>{ownerNames[o]}</option>)}
            </select>
          </label>
          <label>Cans limit
            <input
              type="number"
              inputMode="numeric"
              value={team.cansLimit ?? ''}
              placeholder="none"
              onChange={e => set({ cansLimit: e.target.value ? Number(e.target.value) : undefined })}
            />
          </label>
          <label className="gl-span-2">Sponsor
            <select value={team.sponsorId ?? ''} onChange={e => set({ sponsorId: e.target.value || null })}>
              <option value="">No sponsor</option>
              {garage.visibleSponsors(team.sponsorId).map(s => <option key={s.id} value={s.id}>{s.name} ({s.perkClasses.join(', ')})</option>)}
            </select>
          </label>
          <label className="gl-check gl-span-2">
            <input type="checkbox" checked={team.mixedSponsors} onChange={e => set({ mixedSponsors: e.target.checked })} />
            Allow vehicles with different sponsors
          </label>
          <FontPicker label="Team font" value={team.style?.fontId} onChange={fontId => set({ style: { ...team.style, fontId } })} />
          <fieldset className="gl-span-2">
            <legend>Team color</legend>
            <div className="gl-swatches">
              {accentSwatches.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`gl-swatch ${(team.style?.accent ?? defaultAccent) === c ? 'active' : ''}`}
                  style={{ background: c }}
                  aria-label={`Use color ${c}`}
                  onClick={() => set({ style: { ...team.style, accent: c } })}
                />
              ))}
              <input
                type="color"
                aria-label="Pick any color"
                value={team.style?.accent ?? defaultAccent}
                onChange={e => set({ style: { ...team.style, accent: e.target.value } })}
              />
              <code>{team.style?.accent ?? defaultAccent}</code>
            </div>
          </fieldset>
          <label className="gl-span-all">Notes
            <textarea rows={2} value={team.notes ?? ''} onChange={e => set({ notes: e.target.value || undefined })} />
          </label>
        </div>
        <div className="gl-form-buttons">
          <button type="button" className="gl-btn" onClick={exportTeam}><FontAwesomeIcon icon={faFileExport} /> Export team</button>
          {origin === 'modified' && (
            <button type="button" className="gl-btn" onClick={() => garage.revertTeam(team.id)}><FontAwesomeIcon icon={faRotateLeft} /> Undo my changes</button>
          )}
          {origin === 'local' && (
            <button
              type="button"
              className="gl-btn gl-btn-danger"
              onClick={() => {
                if (!confirm(`Disband ${team.name}? Its vehicles stay in the garage.`)) return;
                garage.deleteTeam(team.id);
                navigate(glBase);
              }}
            >
              <FontAwesomeIcon icon={faTrash} /> Disband team
            </button>
          )}
        </div>
      </details>

      <SponsorSheet sponsorId={team.sponsorId} />
      {team.notes && <p className="gl-team-notes">{team.notes}</p>}

      <div className="gl-toolbar">
        <h3>Roster</h3>
        <button type="button" className="gl-btn" onClick={() => setAdding(a => !a)} aria-expanded={adding}>
          <FontAwesomeIcon icon={adding ? faXmark : faPlus} /> {adding ? 'Done adding' : 'Add existing vehicle'}
        </button>
        {team.vehicleIds.length > 0 && (
          <button type="button" className="gl-btn" onClick={() => setArranging(a => !a)} aria-pressed={arranging}>
            <FontAwesomeIcon icon={arranging ? faCheck : faTableCells} /> {arranging ? 'Done arranging' : 'Arrange cards'}
          </button>
        )}
        <Link className="gl-btn" to={`${glBase}/vehicles/new?team=${team.id}`}><FontAwesomeIcon icon={faPen} /> Build New Vehicle</Link>
      </div>

      {adding && (
        <div className="gl-chips" role="radiogroup" aria-label="Add vehicles to">
          {teamSlots.map(s => (
            <button key={s} type="button" role="radio" aria-checked={addSlot === s} className={addSlot === s ? 'active' : ''} onClick={() => setAddSlot(s)}>
              {teamSlotNames[s]}
            </button>
          ))}
        </div>
      )}
      {adding && (
        <ul className="gl-add-list">
          {candidates.map(v => {
            const reason = teamJoinProblem(team, v, catalog);
            const vs = vehicleStats(v, catalog, team.sponsorId);
            return (
              <li key={v.id}>
                <button
                  type="button"
                  disabled={!!reason}
                  title={reason ?? undefined}
                  onClick={() => {
                    const joined = addToTeam(team, v, catalog, addSlot);
                    if ('team' in joined) garage.saveTeam(joined.team);
                  }}
                >
                  <FontAwesomeIcon icon={faPlus} />
                  <span className="gl-chip-name">{v.name}</span>
                  <span className="gl-chip-meta">{reason ?? `${vs.type?.name ?? ''}${vs.sponsor ? ` · ${vs.sponsor.name}` : ''}`}</span>
                  <span className="gl-chip-cans">{vs.cost}</span>
                  <OwnerBadge owner={v.owner} short />
                </button>
              </li>
            );
          })}
          {!candidates.length && <li className="gl-empty">Every vehicle you can see is already on this team.</li>}
        </ul>
      )}

      <RosterSection team={team} slot="line" vehicles={stats.vehicles} arranging={arranging} onProblem={setProblem} />
      <RosterSection team={team} slot="pits" vehicles={stats.pitted} arranging={arranging} onProblem={setProblem} />
    </section>
  );
}
