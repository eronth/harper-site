import type { BookRecommender } from './book-data';

/** How excited someone is to read it, shown as that many exclamation points. */
export type ExcitementLevel = 1 | 2 | 3;

export type WantToReadInterest = {
  reader: BookRecommender;
  excitement: ExcitementLevel;
};

export type WantToReadBook = {
  id: string;
  title: string;
  author?: string;
  interest: WantToReadInterest[];
};

// TODO: placeholder entries, swap in the real list.
const wantToRead: WantToReadBook[] = [
  {
    id: 'project-hail-mary',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    interest: [
      { reader: 'Nic', excitement: 3 },
    ],
  },
  {
    id: 'the-goose-who-filed-taxes',
    title: 'The Goose Who Filed Taxes',
    author: 'Honkerson P. Feathers',
    interest: [
      { reader: 'Nic', excitement: 2 },
    ],
  },
  {
    id: 'soup-a-memoir',
    title: 'Soup: A Memoir',
    interest: [
      { reader: 'Leslie', excitement: 3 },
      { reader: 'Nic', excitement: 3 },
    ],
  },
  {
    id: 'forty-seven-ways-to-fold-a-sock',
    title: 'Forty-Seven Ways to Fold a Sock (and Why You Shouldn\'t)',
    author: 'Marjorie Lintwhistle',
    interest: [
      { reader: 'Nic', excitement: 1 },
      { reader: 'Leslie', excitement: 2 },
    ],
  },
  {
    id: 'my-cat-is-a-lawyer-now',
    title: 'My Cat Is a Lawyer Now',
    author: 'Dr. Whiskers, Esq.',
    interest: [
      { reader: 'Leslie', excitement: 3 },
    ],
  },
  {
    id: 'the-unbearable-lightness-of-toast',
    title: 'The Unbearable Lightness of Toast',
    author: 'Crumb Butterworth',
    interest: [
      { reader: 'Nic', excitement: 1 },
    ],
  },
  {
    id: 'gerald-and-the-infinite-spreadsheet',
    title: 'Gerald and the Infinite Spreadsheet',
    author: 'Penelope Cellsworth',
    interest: [
      { reader: 'Nic', excitement: 3 },
    ],
  },
  {
    id: 'a-brief-history-of-lost-tupperware-lids',
    title: 'A Brief History of Lost Tupperware Lids',
    interest: [
      { reader: 'Leslie', excitement: 2 },
      { reader: 'Nic', excitement: 1 },
    ],
  },
  {
    id: 'moose-on-the-loose-a-thriller',
    title: 'Moose on the Loose: A Thriller',
    author: 'Bartholomew Antlers',
    interest: [
      { reader: 'Leslie', excitement: 1 },
    ],
  },
  {
    id: 'i-accidentally-became-a-wizard-at-the-dmv',
    title: 'I Accidentally Became a Wizard at the DMV',
    author: 'Tamsin Queueley',
    interest: [
      { reader: 'Nic', excitement: 2 },
      { reader: 'Leslie', excitement: 3 },
    ],
  },
  {
    id: 'the-raccoon-heist',
    title: 'The Raccoon Heist',
    author: 'Bandit McTrashpaw',
    interest: [
      { reader: 'Leslie', excitement: 3 },
    ],
  },
  {
    id: 'zen-and-the-art-of-losing-your-keys',
    title: 'Zen and the Art of Losing Your Keys',
    author: 'Mo Mentarily',
    interest: [
      { reader: 'Nic', excitement: 1 },
    ],
  },
  {
    id: 'pickles-of-the-lost-empire',
    title: 'Pickles of the Lost Empire',
    interest: [
      { reader: 'Nic', excitement: 2 },
    ],
  },
  {
    id: 'ninety-minutes-of-hold-music-a-love-story',
    title: 'Ninety Minutes of Hold Music: A Love Story',
    author: 'Gwendolyn Extension',
    interest: [
      { reader: 'Leslie', excitement: 2 },
    ],
  },
  {
    id: 'how-to-train-your-houseplant-to-fetch',
    title: 'How to Train Your Houseplant to Fetch',
    author: 'Fern Leafington',
    interest: [
      { reader: 'Leslie', excitement: 1 },
      { reader: 'Nic', excitement: 2 },
    ],
  },
  {
    id: 'the-spoon-prophecy',
    title: 'The Spoon Prophecy',
    author: 'Ladle Q. Stirwell',
    interest: [
      { reader: 'Nic', excitement: 3 },
      { reader: 'Leslie', excitement: 1 },
    ],
  },
  {
    id: 'snail-mail-the-fastest-snail-alive',
    title: 'Snail Mail: The Fastest Snail Alive',
    author: 'Turbo Shellby',
    interest: [
      { reader: 'Leslie', excitement: 2 },
    ],
  },
  {
    id: 'waffles-at-the-end-of-the-universe',
    title: 'Waffles at the End of the Universe',
    author: 'Syrup Galaxian',
    interest: [
      { reader: 'Nic', excitement: 3 },
      { reader: 'Leslie', excitement: 3 },
    ],
  },
];

export default wantToRead;
