import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faStar,
  faMask,
  faCarBurst,
  faArrowUpRightFromSquare,
  faChessKnight,
} from '@fortawesome/free-solid-svg-icons';
import Page from '../Page';
import boardGames from '../../data/board-game-data';
import BoardGameCard from './BoardGameCard/BoardGameCard';
import './GameCove.css';

type CoveSection = {
  id: string;
  icon: React.ReactNode;
  title: string;
  text: string;
  path: string;
  isExternal?: boolean;
  comingSoon?: boolean;
};

const coveSections: CoveSection[] = [
  {
    id: 'kirby-air-ride',
    icon: <FontAwesomeIcon icon={faStar} className="tilt" />,
    title: 'Kirby Air Riders',
    text: 'Track your best speedrun times across all courses.',
    path: 'https://karrouter.net/',
    isExternal: true,
  },
  {
    id: 'pd3-skill-navigator',
    icon: <FontAwesomeIcon icon={faMask} />,
    title: 'Payday 3 Skill Navigator',
    text: 'Plan, compare, and share Payday 3 skill builds.',
    path: 'https://pd3skillnavigator.com/',
    isExternal: true,
  },
  {
    id: 'magic-the-gathering',
    icon: (
      <span className="rarity-icon-wrapper">
        <i className="ms ms-rarity rarity-core" />
        <i className="ms ms-rarity rarity-glow rarity-top-glow" />
      </span>
    ),
    title: 'Magic: The Gathering',
    text: 'Our collection of MtG decks, with basic overviews.',
    path: '/game-cove/magic-the-gathering',
  },
  {
    id: 'gaslands',
    icon: <FontAwesomeIcon icon={faCarBurst} />,
    title: 'Gaslands: Refuelled',
    text: 'A garage for building and tracking post-apocalyptic racing teams.',
    path: '/game-cove/gaslands',
    comingSoon: true,
  },
];

function CoveCardContent({ section }: { section: CoveSection }) {
  return (
    <>
      <h2>
        {section.icon}
        {section.title}
        {section.isExternal && (
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="cove-external-icon" />
        )}
        {section.comingSoon && <span className="cove-coming-soon">Coming soon</span>}
      </h2>
      <p>{section.text}</p>
    </>
  );
}

export default function GameCove() {
  return (
    <Page>
      <div className="game-cove">
        <div className="game-cove-header">
          <h1>Game Cove</h1>
          <p>The games we play, and the tools we've built to play them better.</p>
        </div>

        <div className="game-cove-grid">
          {coveSections.map(section =>
            section.isExternal ? (
              <a
                key={section.id}
                href={section.path}
                className="game-cove-card"
              >
                <CoveCardContent section={section} />
              </a>
            ) : (
              <Link key={section.id} to={section.path} className="game-cove-card">
                <CoveCardContent section={section} />
              </Link>
            )
          )}
        </div>

        <h2 className="game-cove-section-heading">Board Games We Enjoy</h2>

        <div className="board-games-grid">
          {boardGames.length > 0 ? (
            boardGames.map(game => <BoardGameCard key={game.id} game={game} />)
          ) : (
            <div className="no-board-games">
              <FontAwesomeIcon icon={faChessKnight} />
              <h3>Still stocking the shelf</h3>
              <p>Check back soon!</p>
            </div>
          )}
        </div>
      </div>
    </Page>
  );
}
