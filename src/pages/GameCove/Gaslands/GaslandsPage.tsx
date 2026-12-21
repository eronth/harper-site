import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCarBurst } from '@fortawesome/free-solid-svg-icons';
import Page from '../../Page';
import GameCoveBackLink from '../GameCoveBackLink';
import './GaslandsPage.css';

export default function GaslandsPage() {
  return (
    <Page>
      <div className="gaslands-page">
        <GameCoveBackLink />

        <div className="gaslands-placeholder">
          <FontAwesomeIcon icon={faCarBurst} />
          <h1>Gaslands: Refuelled</h1>
          <p>The garage is still under construction. Start your engines soon!</p>
        </div>
      </div>
    </Page>
  );
}
