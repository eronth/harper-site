import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  //faUmbrellaBeach,
  faUtensils,
  faCocktail,
  faPaintBrush,
  faGift,
  faWrench,
  faHouseChimney,
  faBook,
  faDice,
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

/**
 * Flip to `false` once the wedding is over: hides the home page registry banner
 * and the sidebar link. The /wedding-registry route itself still works.
 */
export const SHOW_WEDDING_REGISTRY = true;

export const weddingRegistry: Clickable = {
  id: 'wedding-registry',
  icon: <FontAwesomeIcon icon={faGift} />,
  title: {
    full: 'Wedding Registry',
    sidebar: 'Registry',
  },
  text: 'Our wedding registry and gift information',
  path: '/wedding-registry',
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
  { id: 'hobby-bench',
    icon: <FontAwesomeIcon icon={faPaintBrush} />,
    title: {
      full: 'Hobby Bench',
    },
    text: 'Projects, crafts, and the miniature paint collection',
    path: '/hobby-bench'
  },
  // The wedding registry is featured as a banner on the home page instead of a grid card.
  // It stays in this list (when enabled) so the sidebar still links to it.
  ...(SHOW_WEDDING_REGISTRY ? [weddingRegistry] : []),
  { id: 'little-web-tools',
    icon: <FontAwesomeIcon icon={faWrench} />,
    title: {
      full: 'Little Web Tools',
      sidebar: 'Web Tools',
    },
    text: 'Handy utilities for web development tasks',
    path: '/little-web-tools',
  },
  { id: 'game-cove',
    icon: <FontAwesomeIcon icon={faDice} />,
    title: {
      full: 'Game Cove',
      sidebar: 'Games',
    },
    text: 'Video games, board games, and the tools we built for them.',
    path: '/game-cove',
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
