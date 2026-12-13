import type { BookRecommender } from './book-data';

export type CurrentRead = {
  title: string;
  author?: string;
};

/** What each of us is reading right now. Set to null when between books. */
// TODO: placeholder entries, swap in the real books.
const currentlyReading: Record<BookRecommender, CurrentRead | null> = {
  Nic: { title: 'The Goose Who Filed Taxes', author: 'Honkerson P. Feathers' },
  Leslie: { title: 'My Cat Is a Lawyer Now', author: 'Dr. Whiskers, Esq.' },
};

export default currentlyReading;
