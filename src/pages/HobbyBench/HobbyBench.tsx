import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHammer, faPalette, faWrench } from '@fortawesome/free-solid-svg-icons';
import Page from '../Page';
import './HobbyBench.css';

const benchSections = [
  {
    id: 'projects',
    icon: faHammer,
    title: 'Projects & Crafts',
    text: 'Creative projects, repairs, and experiments.',
    path: '/hobby-bench/projects',
  },
  {
    id: 'paints',
    icon: faPalette,
    title: 'Paint Collection',
    text: 'Searchable list of the miniature paints on the shelf.',
    path: '/hobby-bench/paints',
  },
  {
    id: 'web-tools',
    icon: faWrench,
    title: 'Little Web Tools',
    text: 'Handy utilities, converters, and a few toys we built.',
    path: '/hobby-bench/web-tools',
  },
];

export default function HobbyBench() {
  return (
    <Page>
      <div className="hobby-bench">
        <div className="hobby-bench-header">
          <h1>Hobby Bench</h1>
          <p>Where curiosity meets craftsmanship: our projects, the supplies behind them, and the little tools we've built.</p>
        </div>

        <div className="hobby-bench-grid">
          {benchSections.map(section => (
            <Link key={section.id} to={section.path} className="hobby-bench-card">
              <h2>
                <FontAwesomeIcon icon={section.icon} />
                {section.title}
              </h2>
              <p>{section.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </Page>
  );
}
