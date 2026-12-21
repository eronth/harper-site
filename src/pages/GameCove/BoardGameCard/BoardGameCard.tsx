import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserGroup, faHourglassHalf } from '@fortawesome/free-solid-svg-icons';
import type { BoardGame } from '../../../data/board-game-data';
import './BoardGameCard.css';

export default function BoardGameCard({ game }: { game: BoardGame }) {
  return (
    <article className="board-game-card">
      <div className="board-game-card-top">
        <div className="board-game-title-row">
          <h3>{game.title}</h3>
          {game.tag && <span className="board-game-tag">{game.tag}</span>}
        </div>

        <div className="board-game-meta">
          <span>
            <FontAwesomeIcon icon={faUserGroup} /> {game.players} players
          </span>
          {game.playTime && (
            <span>
              <FontAwesomeIcon icon={faHourglassHalf} /> {game.playTime}
            </span>
          )}
        </div>
      </div>

      <div className="board-game-card-body">
        <p>{game.blurb}</p>
      </div>
    </article>
  );
}
