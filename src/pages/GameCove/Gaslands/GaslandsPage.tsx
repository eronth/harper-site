import { useEffect } from 'react';
import { NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faCarSide, faRotateLeft, faShareNodes, faUsers } from '@fortawesome/free-solid-svg-icons';
import Page from '../../Page';
import GameCoveBackLink from '../GameCoveBackLink';
import { owners, ownerNames } from '../../../types/gaslands-types';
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

function DriverPicker() {
  const { driver, setDriver, showAll, setShowAll, showHomebrew, setShowHomebrew } = useGarage();
  return (
    <div className="gl-driver">
      <div className="gl-seg" role="radiogroup" aria-label="Who's driving">
        {owners.map(o => (
          <button key={o} type="button" role="radio" aria-checked={driver === o} className={`gl-owner-${o} ${driver === o ? 'active' : ''}`} onClick={() => setDriver(o)}>
            {ownerNames[o]}
          </button>
        ))}
      </div>
      {driver && (
        <button type="button" className="gl-btn gl-btn-small" title="Forget who's driving on this device" onClick={() => setDriver(null)}>
          <FontAwesomeIcon icon={faRotateLeft} /> Reset
        </button>
      )}
      <label className="gl-check">
        <input type="checkbox" checked={showAll} onChange={e => setShowAll(e.target.checked)} /> Show everyone's
      </label>
      <label className="gl-check">
        <input type="checkbox" checked={showHomebrew} onChange={e => setShowHomebrew(e.target.checked)} /> Show homebrew
      </label>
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
            <DriverPicker />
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
