import { useEffect } from 'react';
import { NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faCarSide, faEye, faEyeSlash, faIdCard, faShareNodes, faUsers } from '@fortawesome/free-solid-svg-icons';
import Page from '../../Page';
import GameCoveBackLink from '../GameCoveBackLink';
import { owners, ownerNames, type Owner } from '../../../types/gaslands-types';
import GarageProvider from './garage/GarageProvider';
import { useGarage } from './garage/garage-context';
import { fontStylesheet, glBase } from './lib/gaslands-style';
import TeamsView from './views/TeamsView';
import TeamDetail from './views/TeamDetail';
import VehiclesView from './views/VehiclesView';
import VehicleEditor from './views/VehicleEditor';
import PlayView from './views/PlayView';
import CatalogView from './views/CatalogView';
import ShareView from './views/ShareView';
import './GaslandsPage.css';

/** Adds the team-font stylesheet once, while the builder is open. */
function useTeamFonts() {
  useEffect(() => {
    const id = 'gaslands-fonts';
    if (document.getElementById(id)) return;
    const link = Object.assign(document.createElement('link'), { id, rel: 'stylesheet', href: fontStylesheet });
    document.head.appendChild(link);
  }, []);
}

/** Whose builds to list, and who's driving. */
function GarageFilters({ driver }: { driver: Owner }) {
  const { setDriver, shownOwners, toggleOwner, showHomebrew, setShowHomebrew } = useGarage();
  return (
    <div className="gl-driver">
      <div className="gl-seg" role="group" aria-label="Whose vehicles and teams to show">
        {owners.map(o => (
          <button
            key={o}
            type="button"
            aria-pressed={shownOwners.includes(o)}
            className={`gl-owner-${o} ${shownOwners.includes(o) ? 'active' : ''}`}
            onClick={() => toggleOwner(o)}
          >
            <FontAwesomeIcon icon={shownOwners.includes(o) ? faEye : faEyeSlash} fixedWidth /> {ownerNames[o]}
          </button>
        ))}
      </div>
      <label className="gl-check">
        <input type="checkbox" checked={showHomebrew} onChange={e => setShowHomebrew(e.target.checked)} /> Show homebrew
      </label>
      <button type="button" className="gl-btn gl-btn-small" title="New vehicles and teams get this name. Tap to change who's driving." onClick={() => setDriver(null)}>
        <FontAwesomeIcon icon={faIdCard} /> Driver: {ownerNames[driver]}
      </button>
    </div>
  );
}

function WhoIsDriving() {
  const { setDriver } = useGarage();
  return (
    <div className="gl-welcome">
      <h2>Who's driving?</h2>
      <p>This device will remember. New vehicles and teams get your name, and you see your own garage first.</p>
      <div className="gl-welcome-buttons">
        {owners.map(o => (
          <button
            key={o} type="button" className={`gl-btn gl-btn-big gl-owner-${o}`}
            onClick={() => setDriver(o)}
          >
            {ownerNames[o]}
          </button>
        ))}
      </div>
    </div>
  );
}

// Remount the editor per vehicle so its draft never carries over from the last one
function VehicleEditorRoute() {
  const { vehicleId } = useParams();
  const { search } = useLocation();
  return <VehicleEditor key={`${vehicleId}${search}`} />;
}

function PlayRoute() {
  const { teamId } = useParams();
  return <PlayView key={teamId} />;
}

const tabs = [
  { to: glBase, label: 'Teams', icon: faUsers, end: true },
  { to: `${glBase}/vehicles`, label: 'Vehicles', icon: faCarSide },
  { to: `${glBase}/catalog`, label: 'Catalog', icon: faBook },
  { to: `${glBase}/share`, label: 'Share', icon: faShareNodes },
];

function Garage() {
  const { driver } = useGarage();
  const playing = useLocation().pathname.startsWith(`${glBase}/play/`);

  return (
    <div className={`gaslands-page ${playing ? 'gl-playing' : ''}`}>
      {!playing && (
        <>
          <GameCoveBackLink />
          <header className="gl-masthead">
            <h1>Gaslands <span>Garage</span></h1>
            {driver && <GarageFilters driver={driver} />}
          </header>
          <nav className="gl-tabs">
            {tabs.map(t => (
              <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => (isActive ? 'active' : '')}>
                <FontAwesomeIcon icon={t.icon} /> {t.label}
              </NavLink>
            ))}
          </nav>
        </>
      )}

      {driver ? (
        <Routes>
          <Route index element={<TeamsView />} />
          <Route path="teams/:teamId" element={<TeamDetail />} />
          <Route path="vehicles" element={<VehiclesView />} />
          <Route path="vehicles/:vehicleId" element={<VehicleEditorRoute />} />
          <Route path="play/:teamId" element={<PlayRoute />} />
          <Route path="catalog" element={<CatalogView />} />
          <Route path="share" element={<ShareView />} />
        </Routes>
      ) : (
        <WhoIsDriving />
      )}
    </div>
  );
}

export default function GaslandsPage() {
  useTeamFonts();
  return (
    <Page>
      <GarageProvider>
        <Garage />
      </GarageProvider>
    </Page>
  );
}
