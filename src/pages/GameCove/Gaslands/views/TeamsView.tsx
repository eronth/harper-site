import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFlagCheckered, faPlus, faTriangleExclamation, faWrench } from '@fortawesome/free-solid-svg-icons';
import { teamSlotNames, type Team } from '../../../../types/gaslands-types';
import { useGarage } from '../garage/garage-context';
import { newId, teamStats } from '../lib/gaslands-rules';
import { glBase, teamStyleVars } from '../lib/gaslands-style';
import { useTeamDrop } from '../lib/use-team-drop';
import { OwnerBadge } from '../components/bits';
import VehicleChip from '../components/VehicleChip';

function TeamCard({ team, onProblem }: { team: Team; onProblem: (m: string) => void }) {
  const { vehicles, catalog } = useGarage();
  const stats = teamStats(team, vehicles, catalog);
  const drop = useTeamDrop(team, onProblem);
  const pitDrop = useTeamDrop(team, onProblem, 'pits');

  return (
    <article className={`gl-team-card ${drop.over ? 'gl-drop-over' : ''}`} style={teamStyleVars(team.style)} {...drop.handlers}>
      <header>
        <h3 className="gl-team-name">{team.name}</h3>
        <OwnerBadge owner={team.owner} />
      </header>
      <div className="gl-team-sponsor">{stats.sponsor?.name ?? 'No sponsor'}{team.mixedSponsors && ' · mixed sponsors'}</div>
      <div className="gl-team-cans">
        <span className={team.cansLimit && stats.cost > team.cansLimit ? 'gl-over' : ''}>{stats.cost}</span>
        {team.cansLimit ? <small> / {team.cansLimit} cans</small> : <small> cans</small>}
      </div>
      <ul className="gl-team-roster">
        {stats.vehicles.map(v => <li key={v.id}>{v.name}</li>)}
        {!stats.vehicles.length && <li className="gl-empty">Drag vehicles here</li>}
      </ul>
      <div className={`gl-team-pits ${pitDrop.over ? 'gl-drop-over' : ''}`} {...pitDrop.handlers}>
        <span className="gl-team-pits-label">{teamSlotNames.pits}</span>
        <ul className="gl-team-roster">
          {stats.pitted.map(v => <li key={v.id}>{v.name}</li>)}
          {!stats.pitted.length && <li className="gl-empty">Drag here to sit out</li>}
        </ul>
      </div>
      {stats.warnings.length > 0 && (
        <div className="gl-team-warn"><FontAwesomeIcon icon={faTriangleExclamation} /> {stats.warnings.length} warning{stats.warnings.length > 1 ? 's' : ''}</div>
      )}
      <footer>
        <Link className="gl-btn gl-btn-workshop" to={`${glBase}/teams/${team.id}`}><FontAwesomeIcon icon={faWrench} /> Workshop</Link>
        <Link className="gl-btn gl-btn-primary" to={`${glBase}/play/${team.id}`}><FontAwesomeIcon icon={faFlagCheckered} /> Play</Link>
      </footer>
    </article>
  );
}

export default function TeamsView() {
  const { teams, vehicles, visible, driver, saveTeam } = useGarage();
  const navigate = useNavigate();
  const [problem, setProblem] = useState<string | null>(null);
  const myTeams = visible(teams);
  const myVehicles = visible(vehicles);

  const newTeam = () => {
    const team: Team = {
      id: newId('team'),
      name: 'New team',
      owner: driver ?? 'nic',
      sponsorId: null,
      mixedSponsors: false,
      vehicleIds: [],
      lineIds: [],
      cansLimit: 50,
      updatedAt: '',
    };
    saveTeam(team);
    navigate(`${glBase}/teams/${team.id}`);
  };

  return (
    <section>
      <div className="gl-toolbar">
        <h2>Teams</h2>
        <button type="button" className="gl-btn gl-btn-primary" onClick={newTeam}><FontAwesomeIcon icon={faPlus} /> New team</button>
      </div>

      {problem && (
        <div className="gl-toast" role="alert">
          <FontAwesomeIcon icon={faTriangleExclamation} /> {problem}
          <button type="button" className="gl-btn gl-btn-small" onClick={() => setProblem(null)}>
            OK
          </button>
        </div>
      )}

      <div className="gl-teams-layout">
        <div className="gl-team-grid">
          {myTeams.map(t => <TeamCard key={t.id} team={t} onProblem={setProblem} />)}
          {!myTeams.length && <p className="gl-empty-state">No teams yet. Start one, or turn on "Show everyone's".</p>}
        </div>

        {myVehicles.length > 0 && (
          <aside className="gl-rack" aria-label="Vehicles to drag onto teams">
            <h3>Motor pool</h3>
            <p className="gl-hint">
              Drag a vehicle onto a team to race it, or onto the team's pits to have it sit out. On a phone, open the team and tap <em>Add vehicle</em>.
            </p>
            {myVehicles.map(v => <VehicleChip key={v.id} vehicle={v} />)}
          </aside>
        )}
      </div>
    </section>
  );
}
