import {
  Donor,
  BudgetItem,
  EventItem,
  CrewMember,
  DonationTier,
  FundraisingMilestone,
  MasterProjectBudget,
} from './types';

export const PAYPAL_POOL_URL = 'https://www.paypal.com/pool/9sXuCfXhbW?sr=ancr';
export const TELEGRAM_AYO_URL = 'https://t.me/ayodrab';

export const MINIMUM_START_GOAL = 3296;
export const INITIAL_FUNDRAISING_GOAL = 6945;
export const CURRENT_TOTAL_RAISED = 2300;

// Optional manually maintained date when the total was verified.
export const FUNDRAISING_LAST_UPDATED: string | null = null;

export const MASTER_PROJECT_BUDGET: MasterProjectBudget = {
  title: 'Master Project Cost Summary (High-Output Spec)',
  subtitle: '2× SAWMOD Tops + 4× 12" Horn Subs + Full Amp/DSP Rack',
  minimumStartRange: '€3,296–€3,625',
  minimumStartAmount: 3296,
  fullSystemRange: '€5,871–€6,945',
  fullSystemMin: 5871,
  fullSystemMax: 6945,
  cabinetsOnlyRange: '€4,055–€4,380',
  vatNote: 'Gross, incl. 19% VAT',
  summaryRows: [
    {
      phase: 'Phase 1',
      scope: '2× High-Output SAWMODs (Rev 1.03 BOM) + the t.racks DSP 408 + 4-ch Tops Amp + Rack & SpeakONs',
      cabinetsOnly: '€2,370',
      completeWithAmps: '€3,296–€3,625',
    },
    {
      phase: 'Phase 2',
      scope: '4× 12" Ported Horn Subs (~27 kg each) + Dedicated Sub Amp + Cables',
      cabinetsOnly: '€1,685–€2,010',
      completeWithAmps: '€2,575–€3,320',
    },
    {
      phase: 'Core Total',
      scope: 'Full 6-Cabinet PA Rig (Core System)',
      cabinetsOnly: '€4,055–€4,380',
      completeWithAmps: '€5,871–€6,945',
      isTotal: true,
    },
    {
      phase: 'Phase 4 (Nice to Have)',
      scope: 'Epoxy & metallic paint, K&M speaker poles, 6 padded slipcovers, 1U patch/power distro & buffer',
      cabinetsOnly: '—',
      completeWithAmps: '+€1,950–€2,500',
    },
    {
      phase: 'All-In Est.',
      scope: 'Core 6-Cabinet System + Phase 4 Finishing',
      cabinetsOnly: '—',
      completeWithAmps: '~€7,820–€9,445',
      isTotal: true,
    },
  ],
  phases: [
    {
      id: 'phase-1',
      title: 'Phase 1: 2× High-Output SAWMODs (Rev 1.03 BOM) + Expandable Rack',
      totalDisplay: '€3,296–€3,625',
      cabinetsOnlyNote: '2× loaded SAWMOD cabinets alone: €2,370 (€2,526 incl. 2× 10 m 4-pole SpeakONs)',
      meta: [
        'Target Cabinet Weight: ~17.5–18.5 kg per loaded top (12 mm birch ply + all-neodymium/ferrite compact loading).',
        'Acoustic Configuration: Bi-amped per box (4 Ω LF parallel pair + 4 Ω nominal MF/HF passive network); high-passed at 80–100 Hz over subs.',
      ],
      items: [
        {
          category: 'CNC, Waveguides & PCBs',
          spec: '2× CNC 12 mm Baltic birch flatpacks (€340), 2× PETG-CF 3D-printed waveguide kits (€220), 2× laser-cut 3.2 mm grille trim rings (€50), passive crossover PCBs (€15)',
          costDisplay: '€625',
          minCost: 625,
          maxCost: 625,
        },
        {
          category: 'LF, MF & HF Drivers',
          spec: '4× B&C 10NDL88 10" neo woofers (@ €248.91 = €995.64) + 4× Ciare HM130 5" mids (@ €49 = €196) + 2× B&C DH450 1" compression drivers (@ €95 = €190)',
          costDisplay: '€1,382',
          minCost: 1382,
          maxCost: 1382,
        },
        {
          category: 'Passive Crossovers',
          spec: '2× JW Sound MF/HF crossover component kits (inductors L1–L4, capacitors C1–C4, resistors R1–R2; €153.86)',
          costDisplay: '€154',
          minCost: 154,
          maxCost: 154,
        },
        {
          category: 'Hardware, Jacks & SpeakONs',
          spec: 'Top hats, feet, Speakon jacks, gasket tape, internal LF & MF/HF cables, ferrules (€100.79) + 2× 10 m external 4-pole SpeakON cables (€156)',
          costDisplay: '€257',
          minCost: 257,
          maxCost: 257,
        },
        {
          category: 'Fasteners & Consumables',
          spec: 'Metric M4/M5/M6 bolts, T-nuts, brass heat-set inserts, screws & PCB standoffs (€58.50) + PVA/PU glue, epoxy, wood filler, sandpaper & Loctite 243 (€50.59)',
          costDisplay: '€108',
          minCost: 108,
          maxCost: 108,
        },
        {
          category: 'Tops Amplifier',
          spec: 'CVR D-604 direct (4 × 600 W @ 8 Ω / 4 × 1,020 W @ 4 Ω, ~€550) or used the t.amp TSA 4-700 (4 × 810 W @ 4 Ω, ~€340)',
          costDisplay: '€340–€550',
          minCost: 340,
          maxCost: 550,
        },
        {
          category: 'System DSP',
          spec: 'the t.racks DSP 408 (4-in / 8-out processor; used/B-stock €340 or new €459)',
          costDisplay: '€340–€459',
          minCost: 340,
          maxCost: 459,
        },
        {
          category: 'Rack & XLR Patch',
          spec: '3U/4U deep rack (≥420 mm, €75) + short XLR patch cables (€15) (2× 10 m SpeakON cables included in Hardware above)',
          costDisplay: '€90',
          minCost: 90,
          maxCost: 90,
        },
      ],
    },
    {
      id: 'phase-2',
      title: 'Phase 2: 4× 12" Ported Horn Subwoofers',
      totalDisplay: '€2,575–€3,320',
      cabinetsOnlyNote: '4× loaded sub cabinets alone: €1,685–€2,010',
      meta: [
        'Target Cabinet Weight: ~27 kg per loaded sub (15 mm birch multiplex + ~6–8 kg neodymium 12" driver).',
      ],
      items: [
        {
          category: 'Wood & CNC',
          spec: '3× sheets 2500 × 1250 × 15 mm BB/BB birch multiplex (€330–€390) + makerspace CNC time (€75–€100)',
          costDisplay: '€405–€490',
          minCost: 405,
          maxCost: 490,
        },
        {
          category: '4× 12" Sub Drivers',
          spec: '4× B&C 12NDL88 (@ €255 = €1,020) or 4× B&C 12NW100 (@ €299 = €1,196) (neodymium)',
          costDisplay: '€1,020–€1,200',
          minCost: 1020,
          maxCost: 1200,
        },
        {
          category: 'Hardware & Finish',
          spec: 'D4/PU adhesive, screws, M6 bolts/tee-nuts, 8× Neutrik NL4MPRXX sockets, 4 mm² wire, rubber feet, M20 pole mounts, Warnex',
          costDisplay: '€260–€320',
          minCost: 260,
          maxCost: 320,
        },
        {
          category: 'Sub Amplifier',
          spec: 'CVR D-2004 (4 × 2,000 W @ 8 Ω, 1 sub/ch) or CVR D-3002 (2 × 3,000 W @ 8 Ω / 2 × 5,100 W @ 4 Ω, 2 subs/ch)',
          costDisplay: '€750–€1,150',
          minCost: 750,
          maxCost: 1150,
        },
        {
          category: 'Sub Cabling',
          spec: '2× 10–15 m 2 × 4 mm² SpeakON cables + 2× 2.5 m 2 × 4 mm² link cables + short XLR jumpers',
          costDisplay: '€140–€160',
          minCost: 140,
          maxCost: 160,
        },
      ],
    },
    {
      id: 'phase-4',
      title: 'Phase 4 (Nice to Have): Epoxy, Metallic Paint, Covers & Extras',
      totalLabel: 'Phase 4 estimate',
      totalDisplay: '+€1,950–€2,500',
      cabinetsOnlyNote: 'Brings the all-in system estimate to ~€7,820–€9,445',
      meta: [
        'Optional finishing & road-protection stage once the core 6-cabinet system is funded and playing.',
      ],
      items: [
        {
          category: 'Epoxy & Metallic Paint',
          spec: 'Wood sealer, 2K basecoat, ultra-clear epoxy resin & chrome/metallic pigment, 2K PU clear topcoat & workshop consumables (upgrade over basic Warnex)',
          costDisplay: '~€500–€665',
          minCost: 500,
          maxCost: 665,
        },
        {
          category: 'Speaker Poles',
          spec: '2× K&M 21339 M20 distance speaker poles',
          costDisplay: '~€135',
          minCost: 135,
          maxCost: 135,
        },
        {
          category: 'Padded Slipcovers',
          spec: 'Custom padded transport slipcovers for 2× SAWMOD tops + 4× 12" horn subs',
          costDisplay: '~€650–€900',
          minCost: 650,
          maxCost: 900,
        },
        {
          category: 'Patch & Power Distro',
          spec: 'Pre-wired 1U rack patch panel & 16 A CEE / Schuko power distribution block',
          costDisplay: '~€220',
          minCost: 220,
          maxCost: 220,
        },
        {
          category: 'Contingency Buffer',
          spec: 'Spare parts, price fluctuations, or workshop redo buffer',
          costDisplay: '~€450–€580',
          minCost: 450,
          maxCost: 580,
        },
      ],
    },
  ],
};

// Staged build order reflecting the High-Output Spec & Minimum to Get Started
export const FUNDRAISING_MILESTONES: FundraisingMilestone[] = [
  {
    id: 'milestone-1',
    targetAmount: 2370,
    targetLabel: '€2,370',
    title: '2 × SAWMOD Horn Tops (Cabinets)',
    summary: 'It’s happening—we’ve started building and are ordering all the parts for the two SAWMOD tops right now (€2,526 BOM incl. 10 m SpeakONs).',
    details: 'Designed by JW Audio; CNC-cut and assembled in Berlin.',
    isKeyHeart: true,
    tag: 'Step 1 · Building Now',
  },
  {
    id: 'milestone-2',
    targetAmount: 3296,
    targetLabel: '€3,296–€3,625',
    title: 'Minimum to Start (Tops Amp, DSP & Rack)',
    summary: 'Next up while we build the tops: adds the 4-ch tops amp, DSP 408 & rack so we can play events right away.',
    details: 'With €3,296 minimum we have playable tops, processing, and amp rack—ready to pair with rented subs.',
    isMinimumStart: true,
    tag: 'Step 2 · Minimum Start',
  },
  {
    id: 'milestone-3',
    targetAmount: 6945,
    targetLabel: '€5,871–€6,945',
    title: '4 × 12" Horn Subs + Sub Amp & Cabling',
    summary: 'Adds our four ~27 kg ported horn subs, dedicated high-power sub amp & cabling for the complete 6-cabinet rig.',
    details: 'Full Phase 2 completion for an independent 6-cabinet system.',
    tag: 'Step 3 · Core Rig',
  },
  {
    id: 'milestone-4',
    targetAmount: 9445,
    targetLabel: '~€7,820–€9,445',
    title: 'Epoxy, Paint, Covers & Extras',
    summary: 'Nice-to-have finishing: epoxy & metallic paint, K&M poles, padded slipcovers, patch/power distro & buffer.',
    details: 'Optional Phase 4 finishing and road protection once the core rig is funded.',
    isNiceToHave: true,
    tag: 'Phase 4 · Nice to Have',
  },
];

export const INITIAL_BUDGET_ITEMS: BudgetItem[] = [
  {
    id: 'sawmod-tops',
    category: 'Phase 1 · Cabinets',
    title: '2 × High-Output SAWMOD Tops',
    cost: 2370,
    funded: 2300,
    description: '2× loaded SAWMOD multiple-entry horns with B&C 10NDL88, Ciare HM130, and B&C DH450 drivers.',
    icon: 'Megaphone',
    specs: '~17.5–18.5 kg each • Bi-amped • JW Audio Rev 1.03 BOM',
  },
  {
    id: 'amps-dsp',
    category: 'Phase 1 · Minimum Start',
    title: 'Tops Amp, DSP 408, Rack & SpeakONs',
    cost: 926,
    funded: 0,
    description: 'Brings Phase 1 to €3,296–€3,625 so the system is playable at events.',
    icon: 'Cpu',
    specs: 'the t.racks DSP 408 • 4-ch amp • 3U/4U rack • 2× 10 m SpeakON',
  },
  {
    id: 'subwoofers',
    category: 'Phase 2 · Low End',
    title: '4 × 12" Ported Horn Subs & Sub Amp',
    cost: 2575,
    funded: 0,
    description: 'Four compact ~27 kg ported horn subwoofers plus dedicated sub amplifier and cabling.',
    icon: 'Speaker',
    specs: '4× 12" neodymium drivers • 15 mm birch ply',
  },
];

export const DONATION_TIERS: DonationTier[] = [
  {
    id: 'tier-1',
    name: 'Kiss on the Cheek',
    minAmount: 15,
    monsterTitle: 'Friendly Supporter',
    perk: 'A playful kiss on the cheek (or an enthusiastic high-five!) and our heartfelt gratitude for helping us build.',
    badge: '💖 €15 Suggestion',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    id: 'tier-2',
    name: 'Slow Tight Dance',
    minAmount: 30,
    monsterTitle: 'Dancefloor Sweetheart',
    perk: 'A slow, tight dance on the dancefloor with us when SUBrina is playing.',
    badge: '💃 €30 Suggestion',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'tier-3',
    name: 'DJ Song Request',
    minAmount: 60,
    monsterTitle: 'Track Selector',
    perk: 'Request a track during one of Ayo & Burcu’s DJ sets (we’ll do our best to blend it into the dancefloor vibe!).',
    badge: '🎵 €60 Suggestion',
    color: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'tier-4',
    name: 'You + 5 on the Guestlist',
    minAmount: 200,
    monsterTitle: 'Crew Backer',
    perk: 'Entry for you and five friends to a SUBrina event of your choice. Message Ayo to arrange it.',
    badge: '👑 €200 Suggestion',
    color: 'from-amber-400 to-pink-500',
  },
];

export const INITIAL_DONORS: Donor[] = [
  {
    id: 'donor-herzberg',
    name: 'Julia P',
    amount: 1250,
    date: 'First Backer',
    message: 'To make the  HRZBRN aka Erwachsenenwochenende sound even more amazing, we chip in for SUBrina',
    isArtist: false,
    isAnonymous: false,
    tierName: 'Guestlist: You + 5 Friends',
    badge: 'First Backer',
    monsterAvatar: '💖',
  },
];

export const SUPPORTER_CLOUD_NAMES: string[] = [
  'Jana W',
  'Carlos V',
  'Valentin S',
  'Jess',
  'Tami',
  'Halid',
  'Basta',
  'Jana S',
  'Montse',
  'Dani',
  'Yoni',
  'Remo',
  'Verena',
  'Johannes',
  'Micha',
  'Carlos',
];

export const INITIAL_ANONYMOUS_COUNT = 0;
export const INITIAL_ANONYMOUS_TOTAL = 0;

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'ev-1',
    title: 'SUBrina FUNdraiser: Round 01 @ Lark',
    subtitle: 'Come dance with us at our first fundraiser',
    date: '2026-10-09',
    formattedDate: 'October 9, 2026 · 21:00 – 04:00',
    time: '21:00 – 04:00',
    venue: 'Lark, Berlin',
    city: 'Berlin',
    description:
      'Our first fundraiser dance at Lark! Opened with a soundbath, followed by live electronic hardware sets, drag performance, DJs, and a live auction to kick off the SUBrina build.',
    lineup: [
      'Soundbath by Lai Raw',
      'Live electronic set by Kallairaw',
      'DJ set by JCow',
      'B2B by asphalt angel & Juicy B',
      'Zak & Luis (drag act)',
      'Live Auction!',
    ],
    tags: ['Lark Berlin'],
    ticketPrice: 'Entry was €15 (nobody turned away for lack of funds).',
    ticketLink: 'https://ra.co/events/2545819',
    status: 'past',
  },
  {
    id: 'ev-2',
    title: 'SUBrina FUNdraiser: Round 02 @ Secret Venue',
    subtitle: 'Round two of dancing for the build',
    date: '2026-11-21',
    formattedDate: 'November 21, 2026 · 21:00 – 04:00',
    time: '21:00 – 04:00',
    venue: 'Secret Venue, Berlin',
    city: 'Berlin',
    description:
      'Round two of our SUBrina fundraiser dances! An ambient cello soundbath, live electronic set, and DJ sets into the early morning that brought us right up to the SAWMOD tops target.',
    lineup: [
      'Soundbath by SIC and Simon Hoffman (electronic & Cello)',
      'Live set by Avi Schneider',
      'DJ sets by Goldmarie and Pandora',
    ],
    tags: ['Secret Venue'],
    ticketPrice: 'Entry was €15 (nobody turned away for lack of funds).',
    ticketLink: '',
    status: 'past',
  },
];

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'crew-burcu',
    name: 'Burcu',
    monsterAlias: 'Community Organizer',
    role: 'Event Producer & Performer',
    bio: 'Longtime Berlin dancer, performer, and organizer with Agentur für Nightlife. Passionate about warm, safe dancefloors and bringing sound quality into our own hands so our friends get the sound they deserve.',
    monsterEmoji: '🎀',
    specialty: 'Community events, gatherings, stage production',
    favoriteHz: '42 Hz',
    favoriteGenre: 'Deep Grooves & Fast Rhythms',
    pronouns: 'she/her',
    accentColor: 'from-pink-500 to-purple-600',
  },
  {
    id: 'crew-ayo',
    name: 'Ayo',
    monsterAlias: 'Sound Builder',
    role: 'DJ & Sound Builder',
    bio: 'DJ with Heart Chor and event organizer. Working in the workshop to assemble, wire, and tune the SAWMOD horns and compact 12-inch horn subs for clear, non-fatiguing sound.',
    monsterEmoji: '⚡',
    specialty: 'Speaker building, workshop assembly, DJ sets',
    favoriteHz: '33 Hz',
    favoriteGenre: 'Bass & Breakbeats',
    pronouns: 'they/he',
    accentColor: 'from-amber-400 to-pink-500',
  },
];
