// Lego Holiday Village data structures
import gingerbreadHomeImages from '../../../../assets/lego-village/village photos/gingerbread home';
import trainStationImages from '../../../../assets/lego-village/village photos/train station';
import miniBakeryImages from '../../../../assets/lego-village/village photos/mini bakery';
import greatTreeImages from '../../../../assets/lego-village/village photos/great tree';
import icePondImages from '../../../../assets/lego-village/village photos/ice pond';
import firehouseImages from '../../../../assets/lego-village/village photos/firehouse';
import toyshopImages from '../../../../assets/lego-village/village photos/toyshop';
import estateHouseImages from '../../../../assets/lego-village/village photos/estate house';
import streetfoodStandImages from '../../../../assets/lego-village/village photos/streetfood stand';
import { elfLodgingImages } from '../../../../assets/lego-village/north pole photos/elf lodging';
import { northPolePostSortingImages } from '../../../../assets/lego-village/north pole photos/north pole post sorting';
import { elfToyWorkshopImages } from '../../../../assets/lego-village/north pole photos/elf toy workshop';
import { candleHolderImages } from '../../../../assets/lego-village/other winter holiday/candle holder';
import { northPoleImages } from '../../../../assets/lego-village/north pole photos/north pole';
import northPoleHeader from '../../../../assets/lego-village/north pole photos/PXL_20261216_093713092_preview.jpeg';

export interface VillageImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Building {
  id: string;
  townId: string;
  name: string;
  description: string;
  thumbnail?: string;
  images: VillageImage[];
  dateAdded?: string;
  isFeatured?: boolean;
}

export interface Town {
  id: string;
  name: string;
  description: string;
  featured?: boolean; // For double-wide layout
  headerImage?: string; // Non-clickable double-wide photo shown above the buildings
  placement?: 'top' | 'bottom'; // Featured towns only: render above or below the side-by-side towns (default top)
}

// Town definitions
const holidayVillageId = 'holiday-village';
const festiveCityId = 'festive-city';
const northPoleId = 'north-pole';
const otherWinterHolidayId = 'other-winter-holiday';
export const towns: Town[] = [
  {
    id: holidayVillageId,
    name: 'Holiday Village',
    description: 'The main collection of festive buildings that started it all.',
    featured: true, // Gets double-wide display
  },
  {
    id: festiveCityId,
    name: 'Festive City',
    description: 'The bustling city adjacent to the village.',
    featured: false,
  },
  {
    id: northPoleId,
    name: 'North Pole',
    description: 'Santa\'s workshop and the magical North Pole town.',
    featured: false,
    headerImage: northPoleHeader,
  },
  {
    id: otherWinterHolidayId,
    name: 'Other Winter Holiday Builds',
    description: 'Other festive builds for the season.',
    featured: true, // Gets full-width display
    placement: 'bottom',
  },
];

// Building definitions
const holidayVillageBuildings: Building[] = [
  {
    id: 'gingerbread-home', townId: holidayVillageId,
    name: 'Gingerbread Home',
    description: 'A cozy gingerbread house with sweet details and festive decorations.',
    thumbnail: gingerbreadHomeImages[0],
    images: gingerbreadHomeImages.map((src, index) => ({
      src,
      alt: `Gingerbread Home - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'train-station', townId: holidayVillageId,
    name: 'Train Station',
    description: 'The holiday village train station where travelers arrive for the season.',
    thumbnail: trainStationImages[0],
    images: trainStationImages.map((src, index) => ({
      src,
      alt: `Train Station - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'mini-bakery', townId: holidayVillageId,
    name: 'Mini Bakery',
    description: 'A charming little bakery serving fresh holiday treats.',
    thumbnail: miniBakeryImages[0],
    images: miniBakeryImages.map((src, index) => ({
      src,
      alt: `Mini Bakery - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'great-tree', townId: holidayVillageId,
    name: 'Great Tree',
    description: 'The magnificent centerpiece tree of the holiday village.',
    thumbnail: greatTreeImages[0],
    images: greatTreeImages.map((src, index) => ({
      src,
      alt: `Great Tree - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'ice-pond', townId: holidayVillageId,
    name: 'Ice Pond',
    description: 'A frozen pond where villagers enjoy ice skating.',
    thumbnail: icePondImages[0],
    images: icePondImages.map((src, index) => ({
      src,
      alt: `Ice Pond - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'firehouse', townId: holidayVillageId,
    name: 'Firehouse',
    description: 'The holiday village fire station, always ready to help.',
    thumbnail: firehouseImages[0],
    images: firehouseImages.map((src, index) => ({
      src,
      alt: `Firehouse - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'toyshop', townId: holidayVillageId,
    name: 'Toyshop',
    description: 'A magical toyshop filled with holiday wonders.',
    thumbnail: toyshopImages[0],
    images: toyshopImages.map((src, index) => ({
      src,
      alt: `Toyshop - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'estate-house', townId: holidayVillageId,
    name: 'Estate House',
    description: 'An elegant estate showcasing grand holiday decorations.',
    thumbnail: estateHouseImages[0],
    images: estateHouseImages.map((src, index) => ({
      src,
      alt: `Estate House - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'streetfood-stand', townId: holidayVillageId,
    name: 'Streetfood Stand',
    description: 'A cozy street vendor serving warm holiday treats.',
    thumbnail: streetfoodStandImages[0],
    images: streetfoodStandImages.map((src, index) => ({
      src, alt: `Streetfood Stand - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
];

const festiveCityBuildings: Building[] = [];

const northPoleBuildings: Building[] = [
  {
    id: 'the-north-pole', townId: northPoleId,
    name: 'THE North Pole!',
    description: 'The one and only pole at the very top of the world.',
    thumbnail: northPoleImages[0],
    images: northPoleImages.map((src, index) => ({
      src,
      alt: `THE North Pole - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'north-pole-post-sorting', townId: northPoleId,
    name: 'North Pole Post Sorting',
    description: 'The North Pole post office, sorting all the mail for Santa to read!',
    thumbnail: northPolePostSortingImages[0],
    images: northPolePostSortingImages.map((src, index) => ({
      src,
      alt: `North Pole Post Sorting - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false
  },
  {
    id: 'elf-lodging', townId: northPoleId,
    name: 'Elf Lodging',
    description: 'Cozy lodging for the hardworking elves of the North Pole.',
    thumbnail: elfLodgingImages[0],
    images: elfLodgingImages.map((src, index) => ({
      src,
      alt: `Elf Lodging - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
  {
    id: 'elf-toy-workshop', townId: northPoleId,
    name: 'Elf Toy Workshop',
    description: 'Where the elves craft magical toys for the holiday season.',
    thumbnail: elfToyWorkshopImages[0],
    images: elfToyWorkshopImages.map((src, index) => ({
      src,
      alt: `Elf Toy Workshop - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false
  }
]

const otherWinterHolidayBuildings: Building[] = [
  {
    id: 'candle-holder', townId: otherWinterHolidayId,
    name: 'Candle Holder',
    description: 'A glowing candle holder to light up the winter nights.',
    thumbnail: candleHolderImages[0],
    images: candleHolderImages.map((src, index) => ({
      src,
      alt: `Candle Holder - Photo ${index + 1}`,
      caption: '', // You can add captions later
    })),
    isFeatured: false,
  },
];

export const buildings: Building[] = [
  ...holidayVillageBuildings,
  ...festiveCityBuildings,
  ...northPoleBuildings,
  ...otherWinterHolidayBuildings,
];

// Manually curated newest buildings
const newestAdditions: string[] = [
  'gingerbread-home',
  'train-station',
  'mini-bakery',
];

// Manually curated featured buildings
export const featuredBuildings: string[] = [
  'firehouse',
  'toyshop',
  'estate-house',
  'streetfood-stand',
];

// Helper functions
export function getBuildingById(id: string): Building | undefined {
  return buildings.find(b => b.id === id);
}

export function getBuildingsByTown(townId: string): Building[] {
  return buildings.filter(b => b.townId === townId);
}

export function getNewestBuildings(): Building[] {
  return newestAdditions
    .map(id => getBuildingById(id))
    .filter((b): b is Building => b !== undefined);
}

export function getFeaturedBuildings(): Building[] {
  return featuredBuildings
    .map(id => getBuildingById(id))
    .filter((b): b is Building => b !== undefined);
}

export function getTownById(id: string): Town | undefined {
  return towns.find(t => t.id === id);
}
