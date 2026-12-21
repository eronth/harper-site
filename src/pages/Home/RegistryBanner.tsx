import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import type { Clickable } from './clickables-data';
import './RegistryBanner.css';

type Props = { item: Clickable };

/** Standalone call-to-action above the home page card. Toggle via SHOW_WEDDING_REGISTRY. */
export default function RegistryBanner({ item }: Props) {
  return (
    <Link to={item.path} className="registry-banner">
      <span className="registry-banner-icon">{item.icon}</span>
      <span className="registry-banner-text">
        <span className="registry-banner-title">{item.title.full}</span>
        <span className="registry-banner-subtitle">{item.text}</span>
      </span>
      <span className="registry-banner-cta">
        View <FontAwesomeIcon icon={faArrowRight} />
      </span>
    </Link>
  );
}
