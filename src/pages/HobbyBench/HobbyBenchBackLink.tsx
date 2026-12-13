import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import './HobbyBenchBackLink.css';

export default function HobbyBenchBackLink() {
  return (
    <Link to="/hobby-bench" className="hobby-bench-back-link">
      <FontAwesomeIcon icon={faArrowLeft} />
      Back to Hobby Bench
    </Link>
  );
}
