import type { Sponsor } from "../../../types/gaslands-types";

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
  },
  {
    id: 'slime',
    name: 'Slime',
    perkClasses: ['Tuning', 'Reckless'],
    notes: [
      'If side-side collision where this vehicle smash attack, resolve another movement step.',
      'Ram requires 0 build slots.',
      'During Wipeout step, if you have more Hazards than Hull Points, gain 1 Audience Vote.'
    ]
  },
  {
    id: 'the-warden',
    name: 'The Warden',
    perkClasses: ['Aggression', 'Badass'],
    notes: [
      'Can buy the "Prison Car" upgrade.',
      'Prison Car: reduce cost by 4 Cans (min 5), reduce hull by 2. Middleweight only.',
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
    ]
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
      'For 2 Cans, you may purchase "Louder Siren" (per car) – Replace bogey with "an enemy vehicle" for Siren.'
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
      'Can purchase MicroPlate Armor (6 cans).',
      'MicroPlate: Increase hull Value by 2, 0 build slots',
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
      'May purchase Trailers. Must have War Rig or at least one Med/Heavy vehicle with Trailer Upgrade.',
      'Each trailer upgrade and War Rig can get a single trailer cargo upgrade for free.',
    ],
    // Trailer stuff
    // Adding a trailer ads Articulated, Ponderous, and Piledriver
    // Trailer (Light) – Trailer. Restricted. Stowage.; Build Slots: - ; Cost: 4
    // Trailer (Middle) – Trailer. Only Middleweight or heavyweight vehicles. Restricted. Stowage.; Build Slots: +1; Cost: 8
    // Trailer (Heavy) – Trailer. Only Heavyweight vehicles. Restricted. Stowage.; Build Slots: +3; Cost: 12
    //Stowage: Weapons must be declared in the cab or on the trailer.
    //Trailer Cargo: Each vehicle with trailer (or war rig) can have 1 upgrade.
    //-Peach moonshine: This vehicle's Molotove Cocktails count as having an infinite number of Ammo Tokens.
    //-Sourmash Jet Booster: At the end of this vehicle's Movement Step,
    // if this  vehicle has 5 or more Hazard Tokens, it must immediately
    // make a forced move Long Straight directly forward. This ignores
    // the Over the LImit special rule.
    //-Siphon Pump: At the start of this vehicle's Attack Step, regardless
    // of whether it is Distracted, this vehicle may take up to one Hazard
    // Token from each vehicle within Short range of it and palce it on
    // this vehicle.
    //-Old Fashioned Corn Liquor: Whenever a vehicle within Medium range
    // of this vehicle gains one or more Hazard Tokens, it gains one
    // additional Hazard Token.
    //-Cattle-Hammer: This vehicle may consider its current Gear to be
    // any value, up to this vehicle's max Gear, during the Wipeout Step,
    // including during any Colisions resoled during the Wipeout Step.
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