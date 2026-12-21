import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import './GameCoveBackLink.css';

export default function GameCoveBackLink() {
  return (
    <Link to="/game-cove" className="game-cove-back-link">
      <FontAwesomeIcon icon={faArrowLeft} />
      Back to Game Cove
    </Link>
  );
}
