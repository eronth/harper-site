export type BoardGame = {
  id: string;
  title: string;
  players: string;    // e.g. '2-4'
  playTime?: string;  // e.g. '30-60 min'
  tag?: string;       // e.g. 'Co-op', 'Deck Builder'
  blurb: React.ReactNode;
};

// Add the games we love here. Example:
// {
//   id: 'some-game',
//   title: 'Some Game',
//   players: '2-4',
//   playTime: '45 min',
//   tag: 'Co-op',
//   blurb: <>Why we keep pulling it off the shelf.</>,
// },
const boardGames: BoardGame[] = [];

export default boardGames;
