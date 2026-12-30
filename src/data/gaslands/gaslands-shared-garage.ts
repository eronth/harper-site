import { defineGarage, turretMounted, type VehicleEntry } from './define-garage';

/*
 * The shared garage: vehicles, teams and homebrew catalog entries everyone sees.
 *
 * To add someone's builds: import their export on the builder's Share tab, then
 * copy the file under "Maintainer: update the shared garage" there and paste it over this one.
 * Exports are plain JSON, so pasting entries into these arrays by hand works too.
 *
 * A vehicle's items are catalog ids. To change something for that car, write an object:
 *   items: ['machine-gun', { catalogId: 'rockets', ammo: 4 }]
 * To put a weapon on a turret, which triples its cost:
 *   items: [turretMounted('machine-gun')]
 *
 * livery says which model car it is, roles say what the build is meant to do:
 *   livery: ['Red'], roles: ['Durable']
 */

const gungineersSponsorId = 'rutherford';
const gungineersTeamId = 'gungineers';
const gungineersOwnerId = 'nic';
const gungineersVehicles: VehicleEntry[] = [
  {
    id: gungineersTeamId + '-tanknator', name: 'Tankinator',
    typeId: 'tank', livery: ['Tank'], roles: ['Tank'],
    sponsorId: gungineersSponsorId, owner: gungineersOwnerId,
    items: ['125mm-cannon'],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: gungineersTeamId + '-navigable-gun-platform', name: 'Navigable Gun Platform',
    typeId: 'truck', livery: ['Silver VW'], roles: ['Mobile Gun'],
    sponsorId: gungineersSponsorId, owner: gungineersOwnerId,
    items: [
      turretMounted('machine-gun'),
      'road-warrior',
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: gungineersTeamId + '-arnies-rocket-taxi', name: "Arnie's Rocket Taxi (ART)",
    typeId: 'car', livery: ['Orange'], roles: ['Rockets', 'More Rockets'],
    sponsorId: gungineersSponsorId, owner: gungineersOwnerId,
    items: [
      'rockets',
      'loader',
      'bullet-time',
      'crowd-pleaser',
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: gungineersTeamId + '-party-bus', name: 'Party Bus',
    typeId: 'bus', livery: ['Party Delivery'], roles: [],
    sponsorId: gungineersSponsorId, owner: gungineersOwnerId,
    items: [
      'flamethrower',
      'mine-dropper',
      'grenades',
      'rc-car-bombs',
      'return-fire',
      'rapid-fire',
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: gungineersTeamId + '-tanknt', name: "Tankn't",
    typeId: 'performance-car', livery: ['Red'], roles: ['Durable'],
    sponsorId: gungineersSponsorId, owner: gungineersOwnerId,
    items: [
      'tank-tracks',
      'armour-plating',
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: gungineersTeamId + '-fisherman', name: 'Fisherman',
    typeId: 'truck', livery: ['Blue Truck'], roles: ['Trapper'],
    sponsorId: gungineersSponsorId, owner: gungineersOwnerId,
    items: [
      'harpoon',
      'mine-dropper',
      'napalm-dropper',
      'dead-eye',
      'rapid-fire',
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: gungineersTeamId + '-the-gunsmith', name: 'The Gunsmith',
    typeId: 'ice-cream-truck', livery: ['blue slick'],
    sponsorId: gungineersSponsorId, owner: gungineersOwnerId,
    items: [
      'rockets', 'magnum',
      'dead-eye', 'loader', 'bullet-time'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z'
  }
];

const championSponsorId = 'miyazaki';
const championTeamId = 'champion-387-squad';
const championOwnerId = 'nic';
const championVehicles: VehicleEntry[] = [
  {
    id: championTeamId + '-slipstream', name: 'Slipstream',
    typeId: 'performance-car', livery: ['Pale Blue'], roles: ['Speedster'],
    sponsorId: championSponsorId, owner: championOwnerId,
    items: [ 'trick-driving', 'chrome-whisperer', 'mine-dropper' ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: championTeamId + '-the-86er', name: 'The \'86er',
    typeId: 'car', livery: ['orange 86'], roles: ['Interference'],
    sponsorId: championSponsorId, owner: championOwnerId,
    items: [ 'powerslide', 'restraint', 'sentry-gun-dropper', 'heavy-machine-gun' ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: championTeamId + '-missile-strike', name: 'Missile Strike',
    typeId: 'car', livery: ['Green'], roles: ['Rear Attack'],
    sponsorId: championSponsorId, owner: championOwnerId,
    items: [ 'handbrake-artist', 'moment-of-glory', 'exploding-ram', 'heavy-machine-gun' ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  }
];

const warmWinterSponsorId = 'the-order-of-the-inferno';
const warmWinterTeamId = 'warm-winter';
const warmWinterOwnerId = 'leslie';
const warmWinterVehicles: VehicleEntry[] = [
  {
    id: warmWinterTeamId + '-winters-ride', name: 'Winter\'s Ride',
    typeId: 'car', livery: [''], roles: ['Winter'],
    sponsorId: warmWinterSponsorId, owner: warmWinterOwnerId,
    items: [
      'highway-to-hell',
      'hot-start',
      'flamethrower',
      'shotgun'
     ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: warmWinterTeamId + '-skeledodge', name: 'Skeledodge',
    typeId: 'truck', livery: [''], roles: [''],
    sponsorId: warmWinterSponsorId, owner: warmWinterOwnerId,
    items: [
      'purifying-flames', 'sympathy-for-the-devil',
      'flamethrower', 'molotov-cocktails', 'napalm-dropper'
     ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: warmWinterTeamId + '-demon-of-speed', name: 'Demon of Speed',
    typeId: 'car', livery: [''], roles: ['not the Speed Demon'],
    sponsorId: warmWinterSponsorId, owner: warmWinterOwnerId,
    items: [
      'violent-manifestation', 'overload',
      'hell-for-leather', 'napalm-dropper'
     ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: warmWinterTeamId + '-yeet', name: 'Yeet',
    typeId: 'car', livery: [''], roles: ['Dropper', 'Try Throwing Stuff'],
    sponsorId: warmWinterSponsorId, owner: warmWinterOwnerId,
    items: [
      'hell-for-leather', 'highway-to-hell',
      'improvised-sludge-thrower',
      'napalm-dropper', 'napalm-dropper'
     ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: warmWinterTeamId + '-cure', name: 'Cure',
    typeId: 'car', livery: [''], roles: ['Oh my god there\'s fire everywhere'],
    sponsorId: warmWinterSponsorId, owner: warmWinterOwnerId,
    items: [
      'purifying-flames',
      'sympathy-for-the-devil',
      'ecstatic-visions', 'hot-start',
      'molotov-cocktails', 'molotov-cocktails', 'molotov-cocktails',
      'armour-plating',
     ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  }
];

const onlyWinterSponsorId = 'beverly-the-devil-on-the-highway';
const onlyWinterTeamId = 'only-winter';
const onlyWinterOwnerId = 'leslie';
const onlyWinterVehicles: VehicleEntry[] = [
  {
    id: onlyWinterTeamId + '-winter-tortured-soul', name: 'Winter, Tortured Soul',
    typeId: 'performance-car', livery: [''], roles: ['Winter', 'Tortured'],
    sponsorId: onlyWinterSponsorId, owner: onlyWinterOwnerId,
    items: [
      'machine-gun',
      'splashback', 'sympathy-for-the-devil',
      // 'angel-of-death', if we drop sympathy and performance car.
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: onlyWinterTeamId + '-past', name: 'of Past',
    typeId: 'buggy', livery: [''], roles: [''],
    sponsorId: onlyWinterSponsorId, owner: onlyWinterOwnerId,
    items: [
      'purifying-flames', 'ecstatic-visions', 'violent-manifestation',
      'caltrop-dropper', 'napalm-dropper'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: onlyWinterTeamId + '-present', name: 'of Present',
    typeId: 'car', livery: [''], roles: [''],
    sponsorId: onlyWinterSponsorId, owner: onlyWinterOwnerId,
    items: [
      'purifying-flames', 'ecstatic-visions',
      'glue-dropper', 'oil-slick-dropper'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: onlyWinterTeamId + '-future', name: 'of Future',
    typeId: 'bike', livery: [''], roles: [''],
    sponsorId: onlyWinterSponsorId, owner: onlyWinterOwnerId,
    items: [
      'purifying-flames', 'ecstatic-visions',
      'barrel-roll', 'armour-plating',
      'improvised-sludge-thrower',
      'smoke-dropper'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  }
];

const fasterSponsorId = 'idris';
const fasterTeamId = 'faster';
const fasterOwnerId = 'nic';
const fasterVehicles: VehicleEntry[] = [
  {
    id: fasterTeamId + '-go-go-go', name: 'Go Go Go',
    typeId: 'drag-racer', livery: [''], roles: ['Fast'],
    sponsorId: fasterSponsorId, owner: fasterOwnerId,
    items: [
      'heavy-machine-gun',
      'expertise', 'moment-of-glory', 'easy-rider',
      'overload', 'time-extended',
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: fasterTeamId + '-faster-1', name: 'Uh',
    typeId: 'car', livery: [''], roles: [''],
    sponsorId: fasterSponsorId, owner: fasterOwnerId,
    items: [
      'nitro-booster', 'hot-start',
      'overload', 'restraint', 'downshift'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: fasterTeamId + '-faster-2', name: 'Texas Jane',
    typeId: 'bike-with-sidecar', livery: [''], roles: ['Twin Shooter', 'Twin Booster'],
    sponsorId: fasterSponsorId, owner: fasterOwnerId,
    items: [
      'nitro-booster', 'nitro-booster',
      'hot-start', 'moment-of-glory',
      'magnum', 'magnum'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: fasterTeamId + '-faster-3', name: 'Deja Vu',
    typeId: 'ice-cream-truck', livery: [''], roles: ['Look at me'],
    sponsorId: fasterSponsorId, owner: fasterOwnerId,
    items: [
      'nitro-booster', 'grenades',
      'trick-driving', 'downshift',
      'hell-for-leather'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  }
];

const monsterSponsorId = 'verney';
const monsterTeamId = 'monster';
const monsterOwnerId = 'nic';
const monsterVehicles: VehicleEntry[] = [
  {
    id: monsterTeamId + '-tankensteins-creation', name: 'Tankenstein\'s Creation',
    typeId: 'truck', livery: [''], roles: ['Tank'],
    sponsorId: monsterSponsorId, owner: monsterOwnerId,
    items: [
      'crusher', 'combat-laser',
      'ram',
      'microplate-armour', 'tank-tracks',
      'feel-no-pain'

    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: monsterTeamId + '-dr-tankenstein', name: 'Dr. Tankenstein',
    typeId: 'buggy', livery: [''], roles: ['Dropper'],
    sponsorId: monsterSponsorId, owner: monsterOwnerId,
    items: [
      'whizbang', 'gyroscope', 'mobile-mechanic', 'eureka',
      'satellite-navigation',
      'sentry-gun-dropper', 'mine-dropper'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  }
];

const veteranDriverSponsorId = 'miyazaki';
const veteranDriverTeamId = 'veteran-driver';
const veteranDriverOwnerId = 'nic';
const veteranDriverVehicles: VehicleEntry[] = [
  {
    id: veteranDriverTeamId + '-the-driver', name: 'The Driver',
    typeId: 'performance-car', livery: [''], roles: ['Entire Team'],
    sponsorId: veteranDriverSponsorId, owner: veteranDriverOwnerId,
    items: [
      'armour-plating', 'nitro-booster',
      turretMounted('machine-gun'),
      // turretMounted('heavy-machine-gun'),
      // turretMounted('minigun'),
      'chrome-whisperer', 'slippery', 'powerslide',
      'handbrake-artist', 'stunt-driver', 'evasive',
      'mister-fahrenheit', 'moment-of-glory', 'restraint',
      'expertise', 'trick-driving', 'easy-rider'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  }
];

const edgeracerSponsorId = 'mishkin';
const edgeracerTeamId = 'edgeracer';
const edgeracerOwnerId = 'leslie';
const edgeracerVehicles: VehicleEntry[] = [
  {
    id: edgeracerTeamId + '-aftershock', name: 'Aftershock',
    typeId: 'performance-car', livery: ['Teal'], roles: [''],
    sponsorId: edgeracerSponsorId, owner: edgeracerOwnerId,
    items: [ 'eureka', 'thumper' ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: edgeracerTeamId + '-stormbolt', name: 'Stormbolt',
    typeId: 'car', livery: ['red/black'], roles: [''],
    sponsorId: edgeracerSponsorId, owner: edgeracerOwnerId,
    items: [
      'arc-lightning-projector', 'dead-eye',
      'loader', 'gyroscope'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: edgeracerTeamId + '-dodt', name: 'DODT',
    typeId: 'car', livery: [''], roles: ['Death or die trying'],
    sponsorId: edgeracerSponsorId, owner: edgeracerOwnerId,
    items: [
      'death-ray', 'grenades',
      'nuclear-engine', 'loader',
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: edgeracerTeamId + '-kickstart', name: 'Kickstart',
    typeId: 'car', livery: ['Purple'], roles: [''],
    sponsorId: edgeracerSponsorId, owner: edgeracerOwnerId,
    items: [
      'kinetic-super-booster',
      'dead-eye', 'loader', 'gyroscope'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: edgeracerTeamId + '-quantum-super', name: 'Quantum Super',
    typeId: 'car', livery: ['Silver'], roles: [''],
    sponsorId: edgeracerSponsorId, owner: edgeracerOwnerId,
    items: [
      'heavy-machine-gun',
      'whizbang', 'gyroscope',
      'satellite-navigation',
      'eureka'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z',
  },
  {
    id: edgeracerTeamId + '-velocerator', name: 'Velocerator',
    typeId: 'bike-with-sidecar', livery: ['Deep Blue'], roles: [''],
    sponsorId: edgeracerSponsorId, owner: edgeracerOwnerId,
    items: [
      'armour-plating', 'tank-tracks',
      'teleporter'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z'
  },
  {
    id: edgeracerTeamId + '-scout', name: 'Scout',
    typeId: 'bike', livery: ['Yellow'], roles: [''],
    sponsorId: edgeracerSponsorId, owner: edgeracerOwnerId,
    items: [
      'satellite-navigation', 'tank-tracks',
      'submachine-gun', 'teleporter'
    ],
    updatedAt: '2026-12-21T00:00:00.000Z'
  }
];

export const sharedGarage = defineGarage({
  vehicles: [
    ...gungineersVehicles,
    ...championVehicles,
    ...warmWinterVehicles,
    ...onlyWinterVehicles,
    ...fasterVehicles,
    ...monsterVehicles,
    ...veteranDriverVehicles,
    ...edgeracerVehicles,
  ],
  teams: [
    { // Gungineers
      sponsorId: gungineersSponsorId, pretitle: 'Rutherford\'s',
      id: gungineersTeamId, name: 'Gungineers',
      owner: gungineersOwnerId,
      vehicleIds: [
        gungineersTeamId+'-tanknator',
        gungineersTeamId+'-navigable-gun-platform',
        gungineersTeamId+'-arnies-rocket-taxi',
        gungineersTeamId+'-party-bus',
        gungineersTeamId+'-tanknt',
        gungineersTeamId+'-fisherman',
        gungineersTeamId+'-the-gunsmith',
      ],
      // On the starting line. Anything not listed here is in the pits.
      lineIds: [],
      style: { fontId: 'black-ops-one', accent: '#e03131' },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
    { // Champion 387 Squad
      sponsorId: championSponsorId, pretitle: 'Miyazaki\'s',
      id: championTeamId, name: 'Champion 387 Squad',
      owner: championOwnerId,
      vehicleIds: [
        championTeamId+'-slipstream',
        championTeamId+'-the-86er',
        championTeamId+'-missile-strike'
      ],
      lineIds: [
        championTeamId+'-slipstream',
        championTeamId+'-the-86er',
        championTeamId+'-missile-strike'
      ],
      style: { fontId: 'graduate', accent: '#e5a50a' },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
    { // Edgeracers
      sponsorId: edgeracerSponsorId, pretitle: 'Mishkin',
      id: edgeracerTeamId, name: 'Edgeracers',
      owner: edgeracerOwnerId,
      vehicleIds: [
        edgeracerTeamId+'-aftershock',
        edgeracerTeamId+'-stormbolt',
        edgeracerTeamId+'-dodt',
        edgeracerTeamId+'-kickstart',
        edgeracerTeamId+'-quantum-super',
        edgeracerTeamId+'-velocerator',
        edgeracerTeamId+'-scout'
      ],
      lineIds: [],
      style: { fontId: 'audiowide', accent: '#00bbbb' },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
    { // Warm Winter
      sponsorId: warmWinterSponsorId, pretitle: 'Inferno',
      id: warmWinterTeamId, name: 'Winter\'s Warm Winter',
      owner: warmWinterOwnerId,
      vehicleIds: [
        warmWinterTeamId+'-winters-ride',
        warmWinterTeamId+'-skeledodge',
        warmWinterTeamId+'-demon-of-speed',
        warmWinterTeamId+'-yeet',
        warmWinterTeamId+'-cure'
      ],
      lineIds: [
        warmWinterTeamId+'-winters-ride',
      ],
      style: { fontId: 'permanent-marker', accent: '#e8590c' },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
    { // Only Winter
      sponsorId: onlyWinterSponsorId, pretitle: 'Beverly',
      id: onlyWinterTeamId, name: 'All eyes on you, Winter',
      owner: onlyWinterOwnerId,
      vehicleIds: [
        onlyWinterTeamId+'-winter-tortured-soul',
        onlyWinterTeamId+'-past',
        onlyWinterTeamId+'-present',
        onlyWinterTeamId+'-future',
      ],
      lineIds: [
        onlyWinterTeamId+'-winter-tortured-soul',
        onlyWinterTeamId+'-past',
        onlyWinterTeamId+'-present',
        onlyWinterTeamId+'-future'
      ],
      style: {
        fontId: 'jim-nightshade', accent: '#2C9BF5',
        // Winter gets the first row to himself, with the spirits centered below
        placements: { [onlyWinterTeamId+'-winter-tortured-soul']: { endsRow: true } },
      },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
    { // Monsters
      sponsorId: monsterSponsorId, pretitle: 'Verney\'s',
      id: monsterTeamId, name: 'Monsters',
      owner: monsterOwnerId,
      vehicleIds: [
        monsterTeamId+'-tankensteins-creation',
        monsterTeamId+'-dr-tankenstein',
      ],
      lineIds: [
        monsterTeamId+'-tankensteins-creation',
        monsterTeamId+'-dr-tankenstein',
      ],
      style: { fontId: 'creepster', accent: '#74b816' },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
    { // Faster!
      sponsorId: fasterSponsorId, pretitle: 'Idris\'',
      id: fasterTeamId, name: 'Faster!',
      owner: fasterOwnerId,
      vehicleIds: [
        fasterTeamId+'-go-go-go',
        fasterTeamId+'-faster-1',
        fasterTeamId+'-faster-2',
        fasterTeamId+'-faster-3'
      ],
      lineIds: [
      ],
      style: { fontId: 'bungee-italic', accent: '#ff0000' },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
    { // Veteran Driver
      sponsorId: veteranDriverSponsorId, pretitle: 'Miyazaki\'s',
      id: veteranDriverTeamId, name: 'Veteran Driver',
      owner: veteranDriverOwnerId,
      vehicleIds: [
        veteranDriverTeamId+'-the-driver',
      ],
      lineIds: [
        veteranDriverTeamId+'-the-driver'
      ],
      style: { fontId: 'michroma', accent: '#556897' },
      updatedAt: '2026-12-21T00:00:00.000Z',
    },
  ],
  catalog: {},
});
