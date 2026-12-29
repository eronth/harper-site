import type { CatalogItem, Sponsor } from "../../../types/gaslands-types";

const builtInSponsors: Sponsor[] = [
  {
    id: 'rutherford',
    name: 'Rutherford',
    perkClasses: ['Badass', 'Military'],
    notes: [
      'May purchase a tank.',
      'Consider any Ammo 3 to be Ammo 4.',
      'No lightweight vehicles.',
      'If this vehicle causes 6 or more hits in a single Attack Step, before Evades, controller gains 1 Audience Vote.',
    ],
    rules: { ammoMap: { 3: 4 }, bannedWeights: ['lightweight'], allowedRestricted: ['tank'] },
  },
  {
    id: 'miyazaki',
    name: 'Miyazaki',
    perkClasses: ['Daring', 'Precision'],
    notes: [
      'First time you push it during activation, don\'t get a hazard token.',
      'Can\'t buy vehicles with base Handling Value of 2-.',
      'At end of activation, if you got 1+ spin, 1+ slide, and 1+ change Gear without wiping out, get a Showing Off token.',
      'At end of activation, if every in-play has SHowing Off, discard all and get 1 Audience Vote.',
      'Discard all SHowing oFf tokens at the end of the Gear Phase.'
    ],
  },
  {
    id: 'mishkin',
    name: 'Mishkin',
    perkClasses: ['Military', 'Technology'],
    notes: [
      'Can purchase electrical weapons and upgrades.',
      'After activating in Gear Phase 4+, add +1 Ammo Token to a single electrical thing.',
      'When you attack with a named weapon that has not been used by any vehicle during this game, get +1 Audience Vote.',
    ],
  },
  {
    id: 'idris',
    name: 'Idris',
    perkClasses: ['Precision', 'Speed'],
    notes: [
      'Nitro upgrade is half cost.',
      'Nitro only causes 3 Hazard instead of 5.',
      'During gear phase 3-, Long Straight gives audience vote (even if from Nitro).',
      'No Gyrocopters.'
    ],
    rules: { itemOverrides: { 'nitro-booster': { cost: 3 } } },
  },
  {
    id: 'slime',
    name: 'Slime',
    perkClasses: ['Tuning', 'Reckless'],
    notes: [
      'If side-side collision where this vehicle smash attack, resolve another movement step.',
      'Ram requires 0 build slots.',
      'During Wipeout step, if you have more Hazards than Hull Points, gain 1 Audience Vote.'
    ],
    rules: { itemOverrides: { ram: { slots: 0 } } },
  },
  {
    id: 'the-warden',
    name: 'The Warden',
    perkClasses: ['Aggression', 'Badass'],
    notes: [
      'If this explodes: +1 Audience vote for middleweight or +2 Audience Votes if heavyweight. Then discard all ammo from wreck.'
    ]
  },
  {
    id: 'scarlett',
    name: 'Scarlett',
    perkClasses: ['Tuning', 'Aggression'],
    notes: [
      'Extra Crewmember is half cost.',
      'At the end of attack, you may permanently reduce Crew Value by any number, and remove 1 Hull Point from a vehicle in base contact for each crew removed.',
      'When another vehicle in contact with this vehicle is Wrecked, gain 1 crew or 2 Audience Votes'
    ],
    rules: { itemOverrides: { 'extra-crewmember': { cost: 2 } } },
  },
  {
    id: 'highway-patrol',
    name: 'Highway Patrol',
    perkClasses: ['Speed', 'Pursuit'],
    notes: [
      'Before first Gear phase, after deployment, nominate an enemy "Bogey"',
      'If the nominated "Bogey" is Wrecked or disqualified, nominate a new "Bogey".',
      'At end of end of movement step, if bogey is in front arc and further than Double Range and visible by vehicle, resolve another Movement Step.',
      'Siren: At end of Attack Step, if this is in bogey\'s rear arc (any range), boguey must reduce Gear by 1 or gain 2 Hazard Tokens.',
      'If Bogey is wiped out, +2 audience votes. if bogey is wrecked, +4 audience votes.',
    ]
  },
  {
    id: 'verney',
    name: 'Verney',
    perkClasses: ['Technology', 'Built'],
    notes: [
      'Can attack with any number of dropped weapons in a single activation.',
      'Get +1 to Evade against shooting against rear.',
      'During attack step, may gain 2 Hazard Tokens to cause all Collisions to be head on.',
      'Whenever a dropped weapon template from this team is removed, +1 Audience Vote.',
    ]
  },
  {
    id: 'maxxine',
    name: 'Maxxine',
    perkClasses: ['Tuning', 'Pursuit'],
    notes: [
      'Can resolve any number of Spin results separately.',
      'If 2 slides, you may use Medium Straight instead of Slide.',
      'If 3+ slides, may use Long Straight instead of Slide.',
      'If slide or spin that ends in Medium range of a friendly without a collision, +1 Audience Vote.'
    ]
  },
  {
    id: 'the-order-of-the-inferno',
    name: 'The Order of the Inferno',
    perkClasses: ['Horror', 'Speed'],
    notes: [
      'Reduce Fire damage by up to 3 (min 1).',
      'While On Fire, +1 to all Evade dice.',
      'At end of Gear Phase, if more enemies are on Fire than allies OR all enemies are on fire, get +1 Audience Vote PER friendly on fire.'
    ]
  },
  {
    id: 'beverly-the-devil-on-the-highway',
    name: 'Beverly, the Devil on the Highway',
    perkClasses: ['Horror', 'Built'],
    notes: [
      'At start of game, after deployment, all allies except one is a Ghost Rider.',
      'Ghost Rider: Ignores and is ignored by other vehicles at all times.',
      'If the non-ghost-rider is removed from play, remove all Ghost Riders.',
      'Respawn Vehicle costs only 1 Audience Vote.',
      'Can always respawn a vehicle, even if other rules prevent it.',
      'Running into enemies gets +1 Soul Token.',
      'Running into non-Ghost Rider can transfer all Soul Tokens. Either gain 1 Audience Vote for each, or repair 2 hull for each (on the non-ghost rider).'
    ]
  },
  {
    id: 'rustys-bootleggers',
    name: "Rusty's Bootleggers",
    perkClasses: ['Reckless', 'Built'],
    notes: [
      'At end of attack step, if this vehicle has more Hazard Tokens than all enemies within Medium combined, gain 1 Audience Vote for each of those enemies with 1+ Hazard.',
      'Wipeout only at 8+ Hazard Tokens.',
      'No hazards for articulated rule if non-Straight template.',
      'Straight is never permitted. Veer is Trivial in any Gear.',
      'Must have War Rig or at least one Med/Heavy vehicle with Trailer Upgrade.',
      'Each trailer upgrade and War Rig can get a single trailer cargo upgrade for free.',
    ],
  }
];

const homebrewSponsors: Sponsor[] = [
  {
    id: 'push',
    name: 'Push',
    perkClasses: ['Aggression', 'Reckless'],
    notes: [
      'Gains a hazard when not Pushing It.',
      'Cannot willingly drop Gear.'
    ],
  }
];

const flagAsHomebrew = (sponsors: Sponsor[]): Sponsor[] =>
  sponsors.map(s => ({ ...s, homebrew: true })); 

export const sponsors: Sponsor[] = [
  ...builtInSponsors,
  ...flagAsHomebrew(homebrewSponsors)
];

const forSponsor = (sponsorId: string, items: Omit<CatalogItem, 'kind' | 'sponsorId'>[]): CatalogItem[] =>
  items.map(item => ({ ...item, kind: 'upgrade', sponsorId }));

const trailerNote = 'Adds Articulated, Ponderous and Piledriver. Stowage: declare each weapon as in the cab or on the trailer.';
const cargoNote = (effect: string) => `Trailer cargo, one per trailer or War Rig. ${effect}`;

/**
 * Upgrades only one sponsor sells, which the rulebook describes with the sponsor.
 * Mishkin's are in the main weapon and upgrade tables, marked mishkinOnly.
 */
export const sponsorItems: CatalogItem[] = [
  ...forSponsor('the-warden', [
    {
      id: 'prison-car', name: 'Prison Car', slots: 0, cost: -4, hullMod: -2, onlyWeights: ['middleweight'], minVehicleCost: 5,
      note: "Can't take the vehicle's cost below 5 cans.",
    },
  ]),
  ...forSponsor('highway-patrol', [
    { id: 'louder-siren', name: 'Louder Siren', slots: 0, cost: 2, note: 'Siren works on any enemy vehicle, not just the Bogey.' },
  ]),
  ...forSponsor('verney', [
    { id: 'microplate-armour', name: 'MicroPlate Armour', slots: 0, cost: 6, hullMod: 2 },
  ]),
  ...forSponsor('rustys-bootleggers', [
    { id: 'trailer-light', name: 'Trailer (Light)', slots: 0, cost: 4, note: trailerNote },
    { id: 'trailer-middle', name: 'Trailer (Middle)', slots: -1, cost: 8, onlyWeights: ['middleweight', 'heavyweight'], note: trailerNote },
    { id: 'trailer-heavy', name: 'Trailer (Heavy)', slots: -3, cost: 12, onlyWeights: ['heavyweight'], note: trailerNote },
    {
      id: 'peach-moonshine', name: 'Peach Moonshine', slots: 0, cost: 0,
      note: cargoNote("This vehicle's Molotov Cocktails never run out of ammo."),
    },
    {
      id: 'sourmash-jet-booster', name: 'Sourmash Jet Booster', slots: 0, cost: 0,
      note: cargoNote('At the end of its Movement Step with 5+ Hazards, it must make a forced Long Straight move directly forward, ignoring Over the Limit.'),
    },
    {
      id: 'siphon-pump', name: 'Siphon Pump', slots: 0, cost: 0,
      note: cargoNote('At the start of its Attack Step, even if Distracted, it may take up to 1 Hazard from each vehicle within Short range.'),
    },
    {
      id: 'old-fashioned-corn-liquor', name: 'Old Fashioned Corn Liquor', slots: 0, cost: 0,
      note: cargoNote('Whenever a vehicle within Medium range gains Hazards, it gains 1 more.'),
    },
    {
      id: 'cattle-hammer', name: 'Cattle-Hammer', slots: 0, cost: 0,
      note: cargoNote('During the Wipeout Step, including its collisions, treat current Gear as any value up to max Gear.'),
    },
  ]),
];
