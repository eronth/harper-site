import type { PerkClass, PerkEntry } from "../../../types/gaslands-types";

const addPerkClass = (perkClass: PerkClass, perks: Omit<PerkEntry, 'class'>[]): PerkEntry[] => {
  return perks.map(perk => ({ ...perk, class: perkClass }));
};

// Listed in rulebook order.
export const perks: PerkEntry[] = [
  ...addPerkClass('Aggression', [
    {
      id: 'double-barreled', name: 'Double-Barreled', cost: 2,
      description: 'During attack Step, up to 3 crew weapons get +1 bonus to hit.',
    },
    {
      id: 'boarding-party', name: 'Boarding Party', cost: 2,
      description: '',
    },
    {
      id: 'battlehammer', name: 'Battlehammer', cost: 4,
      description: '',
    },
    {
      id: 'terrifying-lunatic', name: 'Terrifying Lunatic', cost: 5,
      description: '',
    },
    {
      id: 'grinderman', name: 'Grinderman', cost: 5,
      description: '',
    },
    {
      id: 'murder-tractor', name: 'Murder Tractor', cost: 5,
      description: '',
    },
  ]),
  ...addPerkClass('Badass', [
    {
      id: 'powder-keg', name: 'Powder Keg', cost: 1,
      description: 'May add +1 to explosion check. Treat as +1 weight when explodes. DOES count for Fireworks Perk.',
    },
    {
      id: 'crowd-pleaser', name: 'Crowd Pleaser', cost: 1,
      description: '',
    },
    {
      id: 'road-warrior', name: 'Road Warrior', cost: 2,
      description: '',
    },
    {
      id: 'cover-me', name: 'Cover Me', cost: 2,
      description: '',
    },
    {
      id: 'madman', name: 'Madman', cost: 3,
      description: '',
    },
    {
      id: 'bullet-time', name: 'Bullet-Time', cost: 3,
      description: '',
    },
  ]),
  ...addPerkClass('Built', [
    {
      id: 'dead-weight', name: 'Dead Weight', cost: 2,
      description: '',
    },
    {
      id: 'barrel-roll', name: 'Barrel Roll', cost: 2,
      description: '',
    },
    {
      id: 'bruiser', name: 'Bruiser', cost: 4,
      description: '',
    },
    {
      id: 'splashback', name: 'Splashback', cost: 5,
      description: '',
    },
    {
      id: 'crusher', name: 'Crusher', cost: 7,
      description: '',
    },
    {
      id: 'feel-no-pain', name: 'Feel No Pain', cost: 8,
      description: '',
    },
  ]),
  ...addPerkClass('Daring', [
    {
      id: 'chrome-whisperer', name: 'Chrome-Whisperer', cost: 2,
      description: '',
    },
    {
      id: 'slippery', name: 'Slippery', cost: 3,
      description: '',
    },
    {
      id: 'handbrake-artist', name: 'Handbrake Artist', cost: 3,
      description: '',
    },
    {
      id: 'evasive', name: 'Evasive', cost: 5,
      description: '',
    },
    {
      id: 'powerslide', name: 'Powerslide', cost: 5,
      description: '',
    },
    {
      id: 'stunt-driver', name: 'Stunt Driver', cost: 7,
      description: '',
    },
  ]),
  ...addPerkClass('Horror', [
    {
      id: 'purifying-flames', name: 'Purifying Flames', cost: 1,
      description: '',
    },
    {
      id: 'ecstatic-visions', name: 'Ecstatic Visions', cost: 1,
      description: '',
    },
    {
      id: 'sympathy-for-the-devil', name: 'Sympathy for the Devil', cost: 1,
      description: '',
    },
    {
      id: 'highway-to-hell', name: 'Highway to Hell', cost: 2,
      description: '',
    },
    {
      id: 'violent-manifestation', name: 'Violent Manifestation', cost: 3,
      description: '',
    },
    {
      id: 'angel-of-death', name: 'Angel of Death', cost: 4,
      description: '',
    },
  ]),
  ...addPerkClass('Military', [
    {
      id: 'dead-eye', name: 'Dead-eye', cost: 2,
      description: '',
    },
    {
      id: 'loader', name: 'Loader', cost: 2,
      description: '',
    },
    {
      id: 'fully-loaded', name: 'Fully Loaded', cost: 2,
      description: '',
    },
    {
      id: 'rapid-fire', name: 'Rapid Fire', cost: 2,
      description: '',
    },
    {
      id: 'headshot', name: 'Headshot', cost: 4,
      description: '',
    },
    {
      id: 'return-fire', name: 'Return Fire', cost: 5,
      description: '',
    },
  ]),
  ...addPerkClass('Precision', [
    {
      id: 'mister-fahrenheit', name: 'Mister Fahrenheit', cost: 2,
      description: '',
    },
    {
      id: 'moment-of-glory', name: 'Moment of Glory', cost: 2,
      description: '',
    },
    {
      id: 'restraint', name: 'Restraint', cost: 2,
      description: '',
    },
    {
      id: 'expertise', name: 'Expertise', cost: 3,
      description: '',
    },
    {
      id: 'trick-driving', name: 'Trick Driving', cost: 3,
      description: '',
    },
    {
      id: 'easy-rider', name: 'Easy Rider', cost: 5,
      description: '',
    },
  ]),
  ...addPerkClass('Pursuit', [
    {
      id: 'on-your-tail', name: 'On your Tail', cost: 2,
      description: '',
    },
    {
      id: 'schadenfreude', name: 'Schadenfreude', cost: 2,
      description: '',
    },
    {
      id: 'taunt', name: 'Taunt', cost: 2,
      description: '',
    },
    {
      id: 'out-run', name: 'Out Run', cost: 2,
      description: '',
    },
    {
      id: 'pit', name: 'Pit', cost: 4,
      description: '',
    },
    {
      id: 'unnerving-eye-contact', name: 'Unnerving Eye Contact', cost: 5,
      description: '',
    },
  ]),
  ...addPerkClass('Reckless', [
    {
      id: 'drive-angry', name: 'Drive Angry', cost: 1,
      description: '',
    },
    {
      id: 'hog-wild', name: 'Hog Wild', cost: 2,
      description: '',
    },
    {
      id: 'in-for-a-penny', name: 'In for a Penny', cost: 2,
      description: '',
    },
    {
      id: 'dont-come-knocking', name: "Don't Come Knocking", cost: 4,
      description: '',
    },
    {
      id: 'biggern-you', name: "Bigger'N You", cost: 4,
      description: '',
    },
    // Spelled this way in the book
    {
      id: 'beerserker', name: 'Beerserker', cost: 5,
      description: '',
    },
  ]),
  ...addPerkClass('Speed', [
    {
      id: 'hot-start', name: 'Hot Start', cost: 1,
      description: '',
    },
    {
      id: 'slipstream', name: 'Slipstream', cost: 2,
      description: '',
    },
    {
      id: 'overload', name: 'Overload', cost: 2,
      description: '',
    },
    {
      id: 'downshift', name: 'Downshift', cost: 3,
      description: '',
    },
    {
      id: 'time-extended', name: 'Time Extended!', cost: 3,
      description: '',
    },
    {
      id: 'hell-for-leather', name: 'Hell for Leather', cost: 5,
      description: '',
    },
  ]),
  ...addPerkClass('Technology', [
    {
      id: 'rocket-thrusters', name: 'Rocket Thrusters', cost: 1,
      description: '',
    },
    {
      id: 'whizbang', name: 'Whizbang', cost: 1, rollsClass: 'Speed',
      description: 'At the start of the game, gain a random Speed perk. It is lost at the end of the game.',
    },
    {
      id: 'gyroscope', name: 'Gyroscope', cost: 1, rollsClass: 'Daring',
      description: 'At the start of the game, gain a random Daring perk. It is lost at the end of the game.',
    },
    {
      id: 'satellite-navigation', name: 'Satellite Navigation', cost: 2,
      description: '',
    },
    {
      id: 'mobile-mechanic', name: 'Mobile Mechanic', cost: 3,
      description: '',
    },
    {
      id: 'eureka', name: 'Eureka!', cost: 4,
      description: '',
    },
  ]),
  ...addPerkClass('Tuning', [
    {
      id: 'fenderkiss', name: 'Fenderkiss', cost: 2,
      description: '',
    },
    {
      id: 'rear-drive', name: 'Rear Drive', cost: 2,
      description: '',
    },
    {
      id: 'delicate-touch', name: 'Delicate Touch', cost: 3,
      description: '',
    },
    {
      id: 'momentum', name: 'Momentum', cost: 3,
      description: '',
    },
    {
      id: 'purring', name: 'Purring', cost: 6,
      description: '',
    },
    {
      id: 'skiing', name: 'Skiing', cost: 6,
      description: '',
    },
  ]),
  // Perks outside any class go straight in this list, without addPerkClass.
];
