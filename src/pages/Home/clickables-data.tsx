import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  //faUmbrellaBeach,
  faUtensils,
  faCocktail,
  //faPaintBrush,
  faGift,
  faWrench,
  faHouseChimney,
  faBook,
  faStar,
  faX
} from "@fortawesome/free-solid-svg-icons";
import './clickable-data.css';

export type Clickable = {
  id: string;
  icon: React.ReactNode;
  title: {
    full: string;
    sidebar?: string;
  };
  text: string;
  path: string;
  isExternal?: boolean;
};

const clickables: Clickable[] = [
  { id: 'food-recipes',
    icon: <FontAwesomeIcon icon={faUtensils} />,
    title: {
      full: 'Food Recipes',
    },
    text: 'Delicious culinary meals',
    path: '/food-recipes'
  },
  { id: 'drink-recipes',
    icon: <FontAwesomeIcon icon={faCocktail} />,
    title: {
      full: 'Drink Recipes',
    },
    text: 'Cocktails, coffee, and beverages',
    path: '/drink-recipes'
  },
  { id: 'seasonal-cheering',
    icon: <FontAwesomeIcon icon={faHouseChimney} />,
    title: {
      full: 'Seasonal Cheer',
    },
    text: 'Our traditions and displays for every season',
    path: '/seasonal-cheering'
  },
  // { id: 'vacations',
  //   icon: <FontAwesomeIcon icon={faUmbrellaBeach} />,
  //   title: {
  //     full: 'Vacations and Staycations',
  //     sidebar: 'Vacations',
  //   },
  //   text: 'Our adventures and fun experiences together',
  //   path: '/vacations'
  // },
  // { id: 'projects',
  //   icon: <FontAwesomeIcon icon={faPaintBrush} />,
  //   title: {
  //     full: 'Projects & Crafts',
  //   },
  //   text: 'Our creative endeavors and DIY projects',
  //   path: '/projects'
  // },
  { id: 'placeholder',
    icon: <FontAwesomeIcon icon={faX} />,
    title: {
      full: 'Placeholder Section',
    },
    text: 'I\'ll add another section here!',
    path: '/placeholder'
  },
  { id: 'wedding-registry',
    icon: <FontAwesomeIcon icon={faGift} />,
    title: {
      full: 'Wedding Registry',
      sidebar: 'Registry',
    },
    text: 'Our wedding registry and gift information',
    path: '/wedding-registry'
  },
  { id: 'little-web-tools',
    icon: <FontAwesomeIcon icon={faWrench} />,
    title: {
      full: 'Little Web Tools',
      sidebar: 'Web Tools',
    },
    text: 'Handy utilities for web development tasks',
    path: '/little-web-tools',
  },
  { id: 'kirby-air-ride',
    icon: <FontAwesomeIcon icon={faStar} className="tilt" />,
    title: {
      full: 'Kirby Air Riders',
    },
    text: 'Track your best speedrun times across all courses.',
    path: 'https://karrouter.net/',
    isExternal: true,
  },
  { id: 'magic-the-gathering',
    icon: (
      <span className="rarity-icon-wrapper">
        <i className="ms ms-rarity rarity-core" />
        <i className="ms ms-rarity rarity-glow rarity-top-glow" />
      </span>
    ),
    title: {
      full: 'Magic: The Gathering',
    },
    text: 'Our collection of MtG decks, with basic overviews.',
    path: '/magic-the-gathering',
  },
  { id: 'book-corner',
    icon: <FontAwesomeIcon icon={faBook} />,
    title: {
      full: 'Book Corner',
      sidebar: 'Books',
    },
    text: 'Our favorite books and reading recommendations.',
    path: '/book-corner',
  },
  // { id: 'passions',
  //   icon: <FontAwesomeIcon icon={faStar} />,
  //   title: {
  //     full: 'Passions & Hobbies',
  //   },
  //   text: 'Exploring our interests and hobbies together',
  //   path: '/passions'
  // },
];

export default clickables;
