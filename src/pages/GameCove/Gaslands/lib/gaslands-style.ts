import type { TeamStyle } from '../../../../types/gaslands-types';

export const glBase = '/game-cove/gaslands';

export interface TeamFont {
  id: string;
  name: string;
  family: string;
}

// Loaded from Google Fonts by GaslandsPage, the same way index.html loads the site fonts
export const teamFonts: TeamFont[] = [
  { id: 'garage',           name: 'Garage (default)', family: "'Oswald', sans-serif" },
  { id: 'black-ops-one',    name: 'Black Ops One',    family: "'Black Ops One', sans-serif" },
  { id: 'bungee',           name: 'Bungee',           family: "'Bungee', sans-serif" },
  { id: 'russo-one',        name: 'Russo One',        family: "'Russo One', sans-serif" },
  { id: 'special-elite',    name: 'Special Elite',    family: "'Special Elite', monospace" },
  { id: 'permanent-marker', name: 'Permanent Marker', family: "'Permanent Marker', cursive" },
  { id: 'bangers',          name: 'Bangers',          family: "'Bangers', cursive" },
  { id: 'rye',              name: 'Rye',              family: "'Rye', serif" },
  { id: 'orbitron',         name: 'Orbitron',         family: "'Orbitron', sans-serif" },
  { id: 'creepster',        name: 'Creepster',        family: "'Creepster', cursive" },
];

export const fontStylesheet =
  'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Black+Ops+One&family=Bungee' +
  '&family=Russo+One&family=Special+Elite&family=Permanent+Marker&family=Bangers&family=Rye' +
  '&family=Orbitron:wght@700&family=Creepster&display=swap';

export const defaultAccent = '#f2b705';

export const accentSwatches = ['#f2b705', '#e8590c', '#e03131', '#c2255c', '#9c36b5', '#3b5bdb', '#1c7ed6', '#0ca678', '#74b816', '#adb5bd'];

/** CSS custom properties that carry a team's look into its header, cards and play screen. */
export function teamStyleVars(style?: TeamStyle): React.CSSProperties {
  const font = teamFonts.find(f => f.id === style?.fontId) ?? teamFonts[0];
  return {
    '--team-font': font.family,
    '--team-accent': style?.accent ?? defaultAccent,
  } as React.CSSProperties;
}
