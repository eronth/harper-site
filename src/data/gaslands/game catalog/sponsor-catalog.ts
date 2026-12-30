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
    rules: { minHandling: 3 },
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
    rules: { itemOverrides: { 'nitro-booster': { cost: 3 } }, bannedTypes: ['gyrocopter'] },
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
  },
  {
    id: 'the-hive',
    name: 'The Hive',
    description: 'No cars here: a small squad of roughly car-sized insectoids. Each one uses the stats, special rules and cost of a similar-sized vehicle.',
    perkClasses: ['Horror', 'Technology'],
    notes: [
      'Insectile Mobility: -1 Max Gear and +1 Handling.',
      'Soft Insides: Cannot take BFG.',
      'Buzzing Horde: Wall of Amplifiers only costs 2 Build Slots for middleweight or larger vehicles.',
      'Fight or Flight Instinct: The first time this vehicle is involved in a collision, before the active vehicle declares its reaction, you may choose Fight or Flight for it. The bonus lasts the rest of the game.',
      'Fight: +2 attack dice during Smash Attacks.',
      'Flight: +1 evade die during Smash Attacks, and gain 1 fewer Hazard.',
      'Burrow Ahead: When you pick a straight template, you may ignore all obstructions on it except those overlapping your ending position. If you do, shift down 1 Gear (min 1) and gain 1 Hazard, even if already in Gear 1.',
      'Train Wreck Theory: When an enemy vehicle Wipes Out or Wrecks, place a "helpless crew" token within Short of it, not touching a friendly vehicle. A friendly whose template or ending position overlaps the token devours it and gains a Meal Token. (WIP: what Meal Tokens do is not decided yet.)',
    ],
    rules: {
      gearMod: -1,
      handlingMod: 1,
      bannedItems: ['bfg'],
      itemOverrides: { 'wall-of-amplifiers': { slots: 2, onlyWeights: ['middleweight', 'heavyweight'] } },
    },
  },
  {
    id: 'bookie',
    name: 'Bookie',
    description: 'Bookie Roy Weston owns most of the local casinos, though the legitimacy of his claim is up to speculation.',
    perkClasses: ['Daring', 'Reckless'],
    notes: [
      'Cardshark: When this vehicle declares a smash attack with at least 2 attack dice, you may remove 2 of them to gain a Hustle token at the end of the attack.',
      'Hustle: A vehicle with a Hustle token that is involved in a smash attack must remove it to add 4 Attack or Evade dice.',
      'Suits: Assign each vehicle a Suit, one at a time: Club, Diamond, Spade or Heart. A Suit can\'t be picked again until all four are taken.',
      'Clubs, Called Shot: If you make a shooting attack after resolving a move that includes a slide or spin, you may take 1 Hazard to reroll 1 Attack die.',
      'Diamonds, Double Down: Starts with 2 Hazards and can never drop below 2. +3 Hull Points.',
      'Spades, Flush Em Out: May use Movement Templates as if in 1 Gear higher. If so, take 1 Hazard before the Skid roll.',
      'Hearts, Card Count: During a Skid Check, may take 1 Hazard to treat Handling as +1 (max 6).',
      'Lucky Number 7: Having 7 Hazards at the end of your activation doesn\'t cause a Wipeout, and that vehicle gains a Lucky Token.',
      'Cashing in: At the end of a Gear Phase, discard 3 Lucky Tokens for 1 Audience Vote, or 7 for 3 Audience Votes.',
      'Treadless Snakeyes: If you roll a pair of Hazards, you may discard them. If you do, no rerolls.',
    ],
  },
  {
    id: 'klaus',
    name: 'Klaus',
    description: 'Klaus Nicholls is, as he describes himself, a delivery man in search of a new protege. His funding is a bit of a mystery, and he claims to have been in the critical delivery business for decades. He wants recruits who can prove themselves with rapid package delivery under stress, and what better test than the hectic thunderdome of Gaslands?',
    perkClasses: ['Built', 'Tuning'],
    notes: [
      'The Big Man and his Little Helpers: Before the game, designate one vehicle as The Big Man. The rest are Little Helpers. Each gains perks for its designation.',
      'A Time for Cheer: Start the game with 1 Audience Vote.',
      'Presents for Everyone: At the end of a Gear Phase, if every enemy vehicle has a Package Token, remove them all and gain 1 Audience Vote for each one removed from an enemy.',
      // WIP: what happens when a Package Token is removed. Two versions, pick one.
      // 'Presents for Everyone: When a Package Token is removed from a vehicle, roll a D6. Friendly vehicles may reroll it once. On a 1, gain 1 Hazard at the start of its next activation. On a 2, take a Spin Token. On a 3, a Slide Token. On a 4-6, a Shift Token. After rolling Skid Dice, before resolving, a vehicle may discard one of these tokens to add that result to the roll.',
      // 'Presents for Everyone: When a Package Token is removed from a vehicle, roll a Skid Die and store it on that vehicle\'s dashboard. Friendly vehicles may reroll it once. A stored Hazard gives 1 Hazard at the start of its next activation. Any other result may be discarded after rolling Skid Dice, before resolving, to add it to the roll.',
      'Big Man, Celebrated Arrival: When The Big Man respawns, gain 1 Audience Vote.',
      'Big Man, Executive Delivery: Targets of his weapons with Ammo add 2 Evade dice and take a Package Token. Vehicles affected by weapons he dropped take a Package Token. Sentry Gun can\'t benefit.',
      'Big Man, Tight Squeeze: Once per round, when placing a Movement Template, may slide it sideways in parallel, as when adjusting a shooting template for Arc of Fire. This may avoid collisions or cause new ones.',
      'Little Helper, Dedicated Workers: When a lightweight Little Helper respawns, it may do so within Medium of The Big Man.',
      'Little Helper, Special Dispatch: When in a smash attack with another vehicle, put a Package Token on that vehicle if it doesn\'t already have one from you.',
      'Little Helper, Workshop It: May buy the Workshop upgrade.',
    ],
  },
];

const flagAsHomebrew = (sponsors: Sponsor[]): Sponsor[] =>
  sponsors.map(s => ({ ...s, homebrew: true }));

export const sponsors: Sponsor[] = [
  ...builtInSponsors,
  ...flagAsHomebrew(homebrewSponsors)
];

/** Upgrades, unless an item says otherwise. */
const forSponsor = (
  sponsorId: string,
  items: (Omit<CatalogItem, 'kind' | 'sponsorId' | 'homebrew'> & Partial<Pick<CatalogItem, 'kind'>>)[],
): CatalogItem[] => {
  const homebrew = homebrewSponsors.some(s => s.id === sponsorId) || undefined;
  return items.map(item => ({ kind: 'upgrade', ...item, sponsorId, homebrew }));
};

const trailerNote = 'Adds Articulated, Ponderous and Piledriver. Stowage: declare each weapon as in the cab or on the trailer.';
const cargoNote = (effect: string) => `Trailer cargo, one per trailer or War Rig. ${effect}`;

/**
 * Upgrades only one sponsor sells, which the rulebook describes with the sponsor.
 * Mishkin's are in the main weapon and upgrade tables, marked mishkinOnly.
 * Free 'sponsor' items mark which role a vehicle has when a sponsor's perks differ by vehicle.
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
  ...forSponsor('bookie', [
    {
      id: 'jump-start-gambit', name: 'Jump-Start Gambit', slots: 0, cost: 1,
      note: 'At the start of the game or when this vehicle finishes a Wipeout, may roll a D6. On a 4+, jump-start to Gear 2 and gain 1 Hazard. On a 1, gain 1 Hazard.',
    },
    { id: 'suit-club', kind: 'sponsor', name: 'Suit: Club', slots: 0, cost: 0, note: 'Called Shot: shooting after a move with a slide or spin, may take 1 Hazard to reroll 1 Attack die.' },
    { id: 'suit-diamond', kind: 'sponsor', name: 'Suit: Diamond', slots: 0, cost: 0, hullMod: 3, note: 'Double Down: starts with 2 Hazards and can never drop below 2.' },
    { id: 'suit-spade', kind: 'sponsor', name: 'Suit: Spade', slots: 0, cost: 0, note: 'Flush Em Out: may use templates as if 1 Gear higher, taking 1 Hazard before the Skid roll.' },
    { id: 'suit-heart', kind: 'sponsor', name: 'Suit: Heart', slots: 0, cost: 0, note: 'Card Count: in a Skid Check, may take 1 Hazard for +1 Handling (max 6).' },
  ]),
  ...forSponsor('klaus', [
    { id: 'the-big-man', kind: 'sponsor', name: 'The Big Man', slots: 0, cost: 0, note: 'One per team. Celebrated Arrival, Executive Delivery, Tight Squeeze.' },
    { id: 'little-helper', kind: 'sponsor', name: 'Little Helper', slots: 0, cost: 0, note: 'Dedicated Workers, Special Dispatch, Workshop It.' },
    {
      id: 'workshop', name: 'Workshop', slots: 2, cost: 3, slotsByType: { bike: 1, 'bike-with-sidecar': 1, buggy: 1 },
      note: 'Little Helpers only. 1 slot on a Bike, Bike with Sidecar or Buggy. Before attacking, with The Big Man within Medium, may lose 1 Crew until end of activation to give him ammo for one Ammo 3 or Ammo 5 weapon.',
    },
  ]),
];
