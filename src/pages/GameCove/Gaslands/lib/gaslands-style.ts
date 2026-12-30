import type { TeamStyle } from '../../../../types/gaslands-types';

export const glBase = '/game-cove/gaslands';

export interface TeamFont {
  id: string;
  name: string;
  family: string;
  /** Slanted by the browser, for fonts with no italic of their own. */
  italic?: boolean;
  /** Size multiplier, for fonts that run small next to the others. */
  scale?: number;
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
  { id: 'audiowide',        name: 'Audiowide',        family: "'Audiowide', sans-serif" },
  { id: 'bruno-ace',        name: 'Bruno Ace',        family: "'Bruno Ace SC', sans-serif" },
  { id: 'graduate',         name: 'Graduate',         family: "'Graduate', serif" },
  { id: 'alfa-slab-one',    name: 'Alfa Slab One',    family: "'Alfa Slab One', serif" },
  { id: 'michroma',         name: 'Michroma',         family: "'Michroma', sans-serif" },
  { id: 'montserrat-light', name: 'Montserrat Light', family: "'Montserrat', sans-serif" },
  { id: 'bungee-italic',    name: 'Bungee Italic',    family: "'Bungee', sans-serif", italic: true },
  { id: 'racing-sans-one',  name: 'Racing Sans One',  family: "'Racing Sans One', sans-serif" },
  { id: 'pirata-one',       name: 'Pirata One',       family: "'Pirata One', serif" },
  { id: 'jim-nightshade',   name: 'Jim Nightshade',   family: "'Jim Nightshade', cursive", scale: 1.4 },
];

export const fontStylesheet =
  'https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&family=Black+Ops+One&family=Bungee' +
  '&family=Russo+One&family=Special+Elite&family=Permanent+Marker&family=Bangers&family=Rye' +
  '&family=Orbitron:wght@700&family=Creepster&family=Audiowide&family=Bruno+Ace+SC&family=Graduate' +
  '&family=Alfa+Slab+One&family=Michroma&family=Montserrat:wght@300&family=Racing+Sans+One' +
  '&family=Pirata+One&family=Jim+Nightshade&display=swap';

export const defaultAccent = '#f2b705';

export const accentSwatches = ['#f2b705', '#e8590c', '#e03131', '#c2255c', '#9c36b5', '#3b5bdb', '#1c7ed6', '#0ca678', '#74b816', '#adb5bd'];

/** Sets text in a team font, for previews outside a team's own styling. */
export function fontPreviewStyle(font: TeamFont): React.CSSProperties {
  return {
    fontFamily: font.family,
    ...(font.italic && { fontStyle: 'italic', fontSynthesis: 'style' }),
    ...(font.scale && { fontSize: `${font.scale}em`, lineHeight: 1 }),
  };
}

/** CSS custom properties that carry a team's look into its header, cards and play screen. */
export function teamStyleVars(style?: TeamStyle): React.CSSProperties {
  const font = teamFonts.find(f => f.id === style?.fontId) ?? teamFonts[0];
  return {
    '--team-font': font.family,
    '--team-font-style': font.italic ? 'italic' : 'normal',
    '--team-font-scale': font.scale ?? 1,
    '--team-accent': style?.accent ?? defaultAccent,
  } as React.CSSProperties;
}
