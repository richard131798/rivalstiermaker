export type HeroRole = 'Vanguard' | 'Duelist' | 'Strategist';
export type TierKey = 'S' | 'A' | 'B' | 'C' | 'D';

export interface RivalsHero {
  slug: string;
  name: string;
  code: string;
  role: HeroRole;
  difficulty: 1 | 2 | 3 | 4 | 5;
  tierS105: TierKey;
  tierS11: TierKey;
  tierSolo: TierKey;
  tierLord: TierKey;
  teamUp: string;
  verdict: string;
  strengths: string;
  counters: string;
}

export interface SeasonPreset {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  seoTitle: string;
  seoDesc: string;
  summary: string;
  metaNotes: string;
  faqs: { q: string; a: string }[];
}

export const ROLE_META: Record<HeroRole, { color: string; soft: string; badge: string }> = {
  Vanguard: { color: '#57c1ff', soft: 'rgba(87,193,255,0.16)', badge: 'VNG' },
  Duelist: { color: '#ff6161', soft: 'rgba(255,97,97,0.16)', badge: 'DLS' },
  Strategist: { color: '#59d499', soft: 'rgba(89,212,153,0.16)', badge: 'STR' },
};

export const TIER_COLORS: Record<TierKey, { bg: string; fg: string; label: string }> = {
  S: { bg: '#ff6161', fg: '#000000', label: 'META DEFINING' },
  A: { bg: '#ffc533', fg: '#000000', label: 'STRONG PICK' },
  B: { bg: '#59d499', fg: '#000000', label: 'VIABLE' },
  C: { bg: '#57c1ff', fg: '#000000', label: 'SITUATIONAL' },
  D: { bg: '#6a6b6c', fg: '#ffffff', label: 'NEEDS BUFFS' },
};

export const SEASON_PRESETS: SeasonPreset[] = [
  {
    id: 'season-10-5',
    slug: 'season-10-5',
    name: 'Season 10.5 Competitive Meta',
    shortName: 'Season 10.5',
    badge: 'LIVE PATCH',
    seoTitle: 'Marvel Rivals Tier List Maker — Season 10.5',
    seoDesc:
      'Build and export your Marvel Rivals Season 10.5 tier list. Drag 36 Vanguards, Duelists, and Strategists into S–D tiers and download a 1200x630 PNG.',
    summary:
      'High-elo competitive consensus across Convoy and Domination maps after mid-season tuning to dive Vanguards and double-Strategist ult economy.',
    metaNotes:
      'Double-shield brawl comps and burst-healing Strategists anchor S-Tier, while high-mobility flankers punish isolated backlines on open payload lanes.',
    faqs: [
      {
        q: 'Can I customize the Season 10.5 preset before exporting?',
        a: 'Yes. Load the Season 10.5 preset in one click, drag any hero into a new row (or tap-to-place on mobile), rename tier labels, and export a crisp 1200x630 PNG.',
      },
      {
        q: 'Which role has the highest impact in Season 10.5?',
        a: 'Strategists with defensive immortality ultimates (Luna Snow, Mantis, Invisible Woman) and anchor Vanguards (Doctor Strange, Magneto, Emma Frost) dictate objective tempo.',
      },
    ],
  },
  {
    id: 'season-11',
    slug: 'season-11',
    name: 'Season 11 Early Meta Projection',
    shortName: 'Season 11',
    badge: 'NEW SEASON',
    seoTitle: 'Marvel Rivals Season 11 Tier List Maker',
    seoDesc:
      'Rank every hero for Marvel Rivals Season 11 with our drag-and-drop tier list maker. Filter by Vanguard, Duelist, or Strategist and export HD PNG cards.',
    summary:
      'Early Season 11 ranking template highlighting rising dive-counter picks, refreshed Team-Up anchors, and updated ranked ban priorities.',
    metaNotes:
      'Season 11 favors flexible mid-range hitscan Duelists and off-angle Vanguards who can peel against coordinated dive bursts without sacrificing frontline space.',
    faqs: [
      {
        q: 'How do I share my Season 11 tier list with friends or Reddit?',
        a: 'Click Copy Share URL to generate a compact link encoding your exact S–D placements, or click Export 1200x630 PNG to upload straight to r/marvelrivals or X.',
      },
      {
        q: 'Do I need an account to save my Season 11 board?',
        a: 'No signup required. Your custom placements auto-save privately in your browser localStorage and can be reset or exported anytime.',
      },
    ],
  },
  {
    id: 'solo-queue',
    slug: 'solo-queue',
    name: 'Solo Queue Ranked Carry Tier List',
    shortName: 'Solo Queue',
    badge: 'RANKED CLIMB',
    seoTitle: 'Marvel Rivals Solo Queue Tier List Maker',
    seoDesc:
      'Build your Marvel Rivals Solo Queue climb tier list. Rank self-sufficient carry Vanguards, Duelists, and Strategists that win without voice comms.',
    summary:
      'Weighted toward self-sustain, pick potential, and low team-dependency for climbing Bronze through Grandmaster without a 6-stack.',
    metaNotes:
      'In uncoordinated lobbies, heroes with independent escape tools, self-heal, or fight-winning solo ultimates consistently outperform team-reliant glass cannons.',
    faqs: [
      {
        q: 'Why do some pro S-Tier heroes drop in Solo Queue?',
        a: 'Coordinate-heavy Team-Up comps require disciplined voice callouts; Solo Queue rewards independent duelists and resilient self-peeling Strategists.',
      },
      {
        q: 'Which heroes are safest for solo climbing?',
        a: 'Doctor Strange, Magneto, Hela, Winter Soldier, Luna Snow, and Cloak & Dagger provide consistent value regardless of teammate hero picks.',
      },
    ],
  },
  {
    id: 'lord-mastery',
    slug: 'lord-mastery',
    name: 'Lord Mastery & Icon Grind Tier List',
    shortName: 'Lord Mastery',
    badge: 'LORD ICONS',
    seoTitle: 'Marvel Rivals Lord Mastery Tier List Maker',
    seoDesc:
      'Rank every Marvel Rivals Lord mastery icon and proficiency grind speed. Drag all 36 heroes into S–D tiers and export your Lord tier list PNG.',
    summary:
      'Ranks heroes by Lord proficiency grind speed, stat-padding reliability, and visual prestige of their animated Lord KO prompt and avatar.',
    metaNotes:
      'Strategists with high healing-per-minute and AoE Duelists accumulate Proficiency points fastest, whereas niche assassin kits take noticeably longer per match.',
    faqs: [
      {
        q: 'How long does it take to unlock Lord proficiency?',
        a: 'Most players average 18–24 hours of focused Quick Match or Ranked playtime per hero, with high-output healers and brawlers finishing fastest.',
      },
      {
        q: 'Can I make a personal Lord Icons aesthetics ranking?',
        a: 'Yes — load the Lord Mastery preset or Blank Board, rename tiers to S-Tier Icons / Grinding Next / Skip, and download your 1200x630 PNG.',
      },
    ],
  },
  {
    id: 'vanguard-meta',
    slug: 'vanguard-meta',
    name: 'Vanguard Frontline & Dive Tank Meta',
    shortName: 'Vanguards',
    badge: 'TANK META',
    seoTitle: 'Marvel Rivals Vanguard Tier List Maker',
    seoDesc:
      'Compare and rank every Marvel Rivals Vanguard tank. Evaluate shield anchors, dive bruisers, and peel specialists in our interactive tier maker.',
    summary:
      'Focused comparison of frontline space-makers, barrier anchors, and hyper-mobile dive Vanguards across payload and control objectives.',
    metaNotes:
      'Pairing one main barrier Vanguard (Doctor Strange or Magneto) with an aggressive off-tank (Emma Frost, Groot, or Hulk) remains the most reliable 2-2-2 foundation.',
    faqs: [
      {
        q: 'Can I filter the board to rank only Vanguards?',
        a: 'Yes — click the Vanguard role filter pill above the hero pool to isolate all 11 Vanguards cleanly for tank-only tier lists.',
      },
      {
        q: 'Who is the best solo tank in 1-3-2 comps?',
        a: 'Doctor Strange and Magneto hold solo frontline space most reliably thanks to reactive shields and burst-mitigation cooldowns.',
      },
    ],
  },
  {
    id: 'duelist-meta',
    slug: 'duelist-meta',
    name: 'Duelist DPS & Flanker Meta',
    shortName: 'Duelists',
    badge: 'DPS META',
    seoTitle: 'Marvel Rivals Duelist Tier List Maker',
    seoDesc:
      'Rank all 16 Marvel Rivals Duelists from hitscan anchors to dive assassins. Compare Hela, Winter Soldier, Psylocke, and export a 1200x630 PNG.',
    summary:
      'Focused DPS ranking separating reliable hitscan pressure, anti-dive specialists, and high-ceiling melee assassins across Ranked lobbies.',
    metaNotes:
      'Pairing one long-range hitscan or shield-breaker (Hela, Punisher, Winter Soldier) with an anti-dive or flanker pick prevents enemy Strategists from free-casting.',
    faqs: [
      {
        q: 'Which Duelists carry hardest without a dedicated pocket?',
        a: 'Winter Soldier, Hela, and Namor maintain consistent pick pressure even when your team runs uncoordinated solo-queue drafts.',
      },
      {
        q: 'Can I rank only the 16 Duelists on the board?',
        a: 'Yes — loading this preset pre-ranks all 16 Duelists and moves Vanguards and Strategists cleanly into the unranked pool.',
      },
    ],
  },
  {
    id: 'strategist-meta',
    slug: 'strategist-meta',
    name: 'Strategist Healing & Ult Meta',
    shortName: 'Strategists',
    badge: 'SUPPORT META',
    seoTitle: 'Marvel Rivals Strategist Tier List Maker',
    seoDesc:
      'Rank all 9 Marvel Rivals Strategists by defensive ult uptime, peel, and healing output. Customize S–D tiers and download a 1200x630 PNG card.',
    summary:
      'Evaluates every Strategist by defensive ultimate timing, self-peel against dive assassins, and Team-Up anchor value in 2-2-2 and 1-2-3 comps.',
    metaNotes:
      'Double defensive-ult backlines (Luna Snow + Invisible Woman or Loki copying a support ult) remain the defining win condition in high-elo overtime fights.',
    faqs: [
      {
        q: 'Why do defensive ultimates decide Strategist S-Tier?',
        a: 'Denying enemy Duelist wipes during overtime Convoy pushes outweighs raw scoreboard healing numbers in Grandmaster+ lobbies.',
      },
      {
        q: 'Which Strategist is best for Solo Queue climbers?',
        a: 'Luna Snow, Invisible Woman, Cloak & Dagger, and Rocket Raccoon deliver reliable value even when teammates rarely peel.',
      },
    ],
  },
];

export const RIVALS_HEROES: RivalsHero[] = [
  // Vanguards (11)
  { slug: 'doctor-strange', name: 'Doctor Strange', code: 'DS', role: 'Vanguard', difficulty: 2, tierS105: 'S', tierS11: 'S', tierSolo: 'S', tierLord: 'A', teamUp: 'Gamma Charge', verdict: 'Premier barrier anchor with game-stealing portal flanks and AoE stun ultimate.', strengths: '800-HP shield, portal utility, burst Maelstrom', counters: 'Melee brawlers bypassing shield (Wolverine, Thing)' },
  { slug: 'magneto', name: 'Magneto', code: 'MG', role: 'Vanguard', difficulty: 2, tierS105: 'S', tierS11: 'S', tierSolo: 'S', tierLord: 'A', teamUp: 'Metallic Chaos', verdict: 'Unshakeable anchor tank whose bubbles deny enemy dive bursts and cancel support ults.', strengths: 'Targeted ally bubble, Meteor M ult shutdown', counters: 'Sustained melee cleave inside close range' },
  { slug: 'emma-frost', name: 'Emma Frost', code: 'EF', role: 'Vanguard', difficulty: 3, tierS105: 'S', tierS11: 'S', tierSolo: 'A', tierLord: 'S', teamUp: 'Mental Projection', verdict: 'Hybrid barrier and diamond-form anti-dive brawler dominating mid-range control.', strengths: 'Diamond chokeslam peel, deployable mind shield', counters: 'Long-range poke out of beam range' },
  { slug: 'groot', name: 'Groot', code: 'GR', role: 'Vanguard', difficulty: 2, tierS105: 'S', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Planet X Pals', verdict: 'Map-sculpting wall tank that isolates enemy frontlines from their Strategists.', strengths: 'Line-of-sight wall cuts, huge ult wombo combos', counters: 'Wolverine shred & Punisher turret wall break' },
  { slug: 'hulk', name: 'Hulk', code: 'HK', role: 'Vanguard', difficulty: 4, tierS105: 'A', tierS11: 'A', tierSolo: 'B', tierLord: 'B', teamUp: 'Gamma Charge', verdict: 'High-tempo leap disruptor that enables devastating Gamma Team-Up compositions.', strengths: 'Nonstop leap pressure, exile CC, Gamma anchor', counters: 'Hard chain CC and heavy hitscan focus fire' },
  { slug: 'the-thing', name: 'The Thing', code: 'TH', role: 'Vanguard', difficulty: 2, tierS105: 'A', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Fantastic Four', verdict: 'Displacement-immune frontline brawler built to punish dive tanks and shield anchors.', strengths: 'Unstoppable passive, Earthbound anti-mobility slam', counters: 'Flying duelists and long-range poke' },
  { slug: 'venom', name: 'Venom', code: 'VN', role: 'Vanguard', difficulty: 2, tierS105: 'A', tierS11: 'A', tierSolo: 'A', tierLord: 'S', teamUp: 'Symbiote Bond', verdict: 'Relentless backline dive tank with massive bonus-health sustain cycles.', strengths: 'Swing engage, massive Symbiotic Resilience shield', counters: 'Stun chains interrupting swing escape' },
  { slug: 'thor', name: 'Thor', code: 'TR', role: 'Vanguard', difficulty: 3, tierS105: 'B', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Voltaic Union', verdict: 'High-damage bruiser off-tank excelling in 1v1 duels and Awakening Rune burst.', strengths: 'Burst lightning output, constant displacement', counters: 'Lacks team-wide shield vs double hitscan' },
  { slug: 'captain-america', name: 'Captain America', code: 'CA', role: 'Vanguard', difficulty: 3, tierS105: 'B', tierS11: 'B', tierSolo: 'B', tierLord: 'B', teamUp: 'Voltaic Union', verdict: 'Hyper-mobile point staller who harasses Strategists and buys massive objective time.', strengths: 'Sprint mobility, reflective shield, stall ult', counters: 'Low solo kill threat against double healing' },
  { slug: 'peni-parker', name: 'Peni Parker', code: 'PP', role: 'Vanguard', difficulty: 3, tierS105: 'B', tierS11: 'B', tierSolo: 'A', tierLord: 'A', teamUp: 'Symbiote Bond', verdict: 'Area-denial specialist lethal on Domination chokes and defensive Convoy holds.', strengths: '3-second web stun, minefield anti-dive nest', counters: 'Ranged flyers destroying nest from off-angles' },
  { slug: 'angela', name: 'Angela', code: 'AG', role: 'Vanguard', difficulty: 3, tierS105: 'B', tierS11: 'B', tierSolo: 'B', tierLord: 'B', teamUp: 'Asgardian Vanguard', verdict: 'Skirmish-oriented frontline duelist tank thriving in fast tempo engagements.', strengths: 'Strong duel pressure, crisp engage timing', counters: 'Heavy poke comps with long sightlines' },

  // Duelists (16)
  { slug: 'hela', name: 'Hela', code: 'HL', role: 'Duelist', difficulty: 3, tierS105: 'S', tierS11: 'S', tierSolo: 'S', tierLord: 'S', teamUp: 'Ragnarok Rebirth', verdict: 'Two-tap hitscan queen controlling long sightlines and shutting down aerial threats.', strengths: 'Lethal hitscan crits, safe crow escape, zoning ult', counters: 'Coordinated dive tanks closing gap fast' },
  { slug: 'winter-soldier', name: 'Winter Soldier', code: 'WS', role: 'Duelist', difficulty: 3, tierS105: 'S', tierS11: 'S', tierSolo: 'S', tierLord: 'S', teamUp: 'Ammo Overload', verdict: 'All-range brawler with displacement hook, bonus health on abilities, and reset ult.', strengths: 'Hook picks, anti-dive uppercut, AGAIN ult chain', counters: 'Extreme long-range snipers out of hook range' },
  { slug: 'psylocke', name: 'Psylocke', code: 'PS', role: 'Duelist', difficulty: 5, tierS105: 'S', tierS11: 'S', tierSolo: 'A', tierLord: 'S', teamUp: 'Mental Projection', verdict: 'Surgical stealth assassin deleting isolated Strategists before teams can peel.', strengths: 'Invisibility flanks, double dash, backline ult', counters: 'Grouped brawl comps with Namor squids' },
  { slug: 'storm', name: 'Storm', code: 'ST', role: 'Duelist', difficulty: 3, tierS105: 'S', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Voltaic Union', verdict: 'Team-wide damage aura booster paired with a devastating backline-wiping hurricane ult.', strengths: 'AoE damage/speed aura, piercing wind bolts', counters: 'Hela & Punisher hitscan pressure' },
  { slug: 'wolverine', name: 'Wolverine', code: 'WV', role: 'Duelist', difficulty: 3, tierS105: 'S', tierS11: 'S', tierSolo: 'A', tierLord: 'A', teamUp: 'Fastball Special', verdict: 'Percentage-HP tank shredder that forces enemy Vanguards to play terrified.', strengths: 'Feral Leap kidnap, max-HP shred, revive passive', counters: 'Invisible Woman push & airborne duelists' },
  { slug: 'namor', name: 'Namor', code: 'NM', role: 'Duelist', difficulty: 2, tierS105: 'A', tierS11: 'A', tierSolo: 'S', tierLord: 'A', teamUp: 'Chilling Charisma', verdict: 'Gold-standard anti-dive turret marksman protecting backlines from Spider-Man & Panther.', strengths: 'Auto-tracking squids, invulnerable bubble', counters: 'Shield-heavy slow poke comps' },
  { slug: 'star-lord', name: 'Star-Lord', code: 'SL', role: 'Duelist', difficulty: 2, tierS105: 'A', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Guardian Revival', verdict: 'Relentless off-angle skirmisher with dodge i-frames and auto-aim ult pressure.', strengths: 'High uptime mobility, dodge reload, fast ult charge', counters: 'Defensive support ults negating Galactic Legend' },
  { slug: 'human-torch', name: 'Human Torch', code: 'HT', role: 'Duelist', difficulty: 3, tierS105: 'A', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Fantastic Four', verdict: 'Aerial zone-control blaster carving fiery choke cages across objectives.', strengths: 'Flame field area denial, vertical dive slam', counters: 'Disciplined hitscan focus fire' },
  { slug: 'magik', name: 'Magik', code: 'MK', role: 'Duelist', difficulty: 4, tierS105: 'A', tierS11: 'A', tierSolo: 'A', tierLord: 'S', teamUp: 'Dimensional Shortcut', verdict: 'High-ceiling melee assassin generating bonus health mid-combo to snowball fights.', strengths: 'Portal i-frames, one-shot combo, Darkchylde cleave', counters: 'Namor turrets, Peni mines, aerial comps' },
  { slug: 'spider-man', name: 'Spider-Man', code: 'SM', role: 'Duelist', difficulty: 5, tierS105: 'A', tierS11: 'A', tierSolo: 'B', tierLord: 'S', teamUp: 'Symbiote Bond', verdict: 'Fastest map-rollout assassin with unmatched pick speed in skilled hands.', strengths: 'Web-swing flanks, environmental pulls, instant burst', counters: 'Namor squids, Wanda lock-on, grouped peel' },
  { slug: 'punisher', name: 'The Punisher', code: 'PN', role: 'Duelist', difficulty: 1, tierS105: 'A', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Ammo Overload', verdict: 'Reliable sustained DPS melting Groot walls, shields, and airborne targets.', strengths: 'Rifle + shotgun versatility, turret shield break', counters: 'Dive burst during stationary turret setup' },
  { slug: 'hawkeye', name: 'Hawkeye', code: 'HE', role: 'Duelist', difficulty: 4, tierS105: 'B', tierS11: 'A', tierSolo: 'B', tierLord: 'B', teamUp: 'Allied Agents', verdict: 'High-risk one-shot archer rewarding elite crosshair discipline on narrow lanes.', strengths: 'Instant headshot picks, double-jump escape', counters: 'Barrier tanks and hyper-fast flankers' },
  { slug: 'moon-knight', name: 'Moon Knight', code: 'MN', role: 'Duelist', difficulty: 3, tierS105: 'B', tierS11: 'B', tierSolo: 'A', tierLord: 'A', teamUp: 'Lunar Force', verdict: 'Ankh bounce specialist shredding tightly stacked teams and static backlines.', strengths: 'Massive AoE cleave, fast ult tempo', counters: 'Quick Ankh destruction and solo dive duels' },
  { slug: 'black-panther', name: 'Black Panther', code: 'BP', role: 'Duelist', difficulty: 4, tierS105: 'B', tierS11: 'B', tierSolo: 'B', tierLord: 'S', teamUp: 'Dimensional Shortcut', verdict: 'Blink-speed dash-reset flanker punishing immobile Strategists.', strengths: 'Unpredictable dash chains, backline chaos', counters: 'Missing a single reset mark or anti-dive CC' },
  { slug: 'scarlet-witch', name: 'Scarlet Witch', code: 'SW', role: 'Duelist', difficulty: 1, tierS105: 'C', tierS11: 'C', tierSolo: 'B', tierLord: 'A', teamUp: 'Metallic Chaos', verdict: 'Accessible anti-flanker with forgiving lock-on beam and double phase escape.', strengths: 'Consistent peel vs Spider-Man, safe phase', counters: 'High-elo hitscan interrupting slow ult cast' },
  { slug: 'black-widow', name: 'Black Widow', code: 'BW', role: 'Duelist', difficulty: 4, tierS105: 'D', tierS11: 'C', tierSolo: 'D', tierLord: 'C', teamUp: 'Allied Agents', verdict: 'Precision sniper struggling to match Hela and Hawkeye burst without damage boost.', strengths: 'Long-range poke, stun kick peel', counters: 'Shield spam and lack of solo one-tap' },

  // Strategists (9)
  { slug: 'luna-snow', name: 'Luna Snow', code: 'LS', role: 'Strategist', difficulty: 2, tierS105: 'S', tierS11: 'S', tierSolo: 'S', tierLord: 'S', teamUp: 'Chilling Charisma', verdict: 'Gold-standard main healer with 12-second fight-deciding healing/damage ult.', strengths: 'Hitscan healing, freeze peel, strongest defensive ult', counters: 'Magneto ult one-shot during dance' },
  { slug: 'invisible-woman', name: 'Invisible Woman', code: 'IW', role: 'Strategist', difficulty: 3, tierS105: 'S', tierS11: 'S', tierSolo: 'S', tierLord: 'S', teamUp: 'Fantastic Four', verdict: 'S-Tier utility Strategist combining piercing heals, force push peel, and stealth ult.', strengths: 'Ally guardian shield, push/pull displacement', counters: 'Spread comps outside piercing line' },
  { slug: 'cloak-and-dagger', name: 'Cloak & Dagger', code: 'CD', role: 'Strategist', difficulty: 2, tierS105: 'S', tierS11: 'A', tierSolo: 'S', tierLord: 'S', teamUp: 'Lunar Force', verdict: 'Ultra-reliable dual-form Strategist pairing auto-aim heals with team-wide phase save.', strengths: 'Fastest ult charge, Cloak shroud dodges ults', counters: 'Burst ults catching Dagger out of phase' },
  { slug: 'loki', name: 'Loki', code: 'LK', role: 'Strategist', difficulty: 4, tierS105: 'S', tierS11: 'S', tierSolo: 'A', tierLord: 'S', teamUp: 'Ragnarok Rebirth', verdict: 'High-skill Strategist whose Regeneration Domain negates lethal ultimates on cooldown.', strengths: 'Immortality rune lamp, clone burst, double support ult', counters: 'Moon Knight Ankh bouncing off clones' },
  { slug: 'mantis', name: 'Mantis', code: 'MT', role: 'Strategist', difficulty: 2, tierS105: 'A', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Guardian Revival', verdict: 'Aggressive damage-boost Strategist with reliable sleep peel and speed/heal ult.', strengths: 'Damage boost breakpoints, spore sleep, high DPS', counters: 'Lower burst heal into sustained frontline poke' },
  { slug: 'rocket-raccoon', name: 'Rocket Raccoon', code: 'RR', role: 'Strategist', difficulty: 1, tierS105: 'A', tierS11: 'A', tierSolo: 'S', tierLord: 'S', teamUp: 'Ammo Overload', verdict: 'Elusive revival Strategist keeping teammates alive with B.R.B. beacon and 40% damage amp.', strengths: 'Free revive beacon, tiny hitbox, wall-climb', counters: 'Lacks defensive immortality ult vs team wipes' },
  { slug: 'adam-warlock', name: 'Adam Warlock', code: 'AW', role: 'Strategist', difficulty: 3, tierS105: 'B', tierS11: 'B', tierSolo: 'B', tierLord: 'B', teamUp: 'Guardian Revival', verdict: 'Triple-support specialist bringing Soul Bond mitigation and clutch team revives.', strengths: 'Soul Bond burst share, hitscan burst, mass rez', counters: 'Zero mobility against persistent dive' },
  { slug: 'jeff-the-land-shark', name: 'Jeff the Land Shark', code: 'JF', role: 'Strategist', difficulty: 1, tierS105: 'C', tierS11: 'C', tierSolo: 'B', tierLord: 'S', teamUp: 'Planet X Pals', verdict: 'Beloved flank-capable healer with clutch cliff-swallow ultimates on select maps.', strengths: 'Tiny swim hitbox, speed bubbles, swallow ult', counters: 'High-elo teams scattering on ult audio cue' },
  { slug: 'ultron', name: 'Ultron', code: 'UL', role: 'Strategist', difficulty: 3, tierS105: 'B', tierS11: 'A', tierSolo: 'A', tierLord: 'A', teamUp: 'Stark Protocol', verdict: 'Aerial drone Strategist pairing steady passive healing with oppressive poke pressure.', strengths: 'Flight safety, drone AoE heal, strong damage', counters: 'Hitscan snipers tracking aerial paths' },
];

export function getHeroBySlug(slug: string): RivalsHero | undefined {
  return RIVALS_HEROES.find((h) => h.slug === slug);
}

export function getPresetBySlug(slug: string): SeasonPreset {
  return SEASON_PRESETS.find((p) => p.slug === slug) || SEASON_PRESETS[0];
}

export function getTeamUpPartners(hero: RivalsHero): RivalsHero[] {
  return RIVALS_HEROES.filter((h) => h.slug !== hero.slug && h.teamUp === hero.teamUp);
}

export function getMentionedCounters(hero: RivalsHero): RivalsHero[] {
  const lower = hero.counters.toLowerCase();
  return RIVALS_HEROES.filter((h) => {
    if (h.slug === hero.slug) return false;
    const base = h.name.toLowerCase().replace(/^the\s+/, '');
    return lower.includes(h.name.toLowerCase()) || (base.length >= 4 && lower.includes(base));
  });
}

export function getHeroSkipAdvice(hero: RivalsHero): string {
  if (hero.tierS105 === 'C' || hero.tierS105 === 'D') {
    return `Skip ${hero.name} in high-elo Ranked unless you specifically counter the enemy draft or run ${hero.teamUp} with a duo — ${hero.counters} will punish slow output faster than you can farm ultimates.`;
  }
  if (hero.difficulty >= 4 && hero.tierSolo !== 'S') {
    return `Walk away from ${hero.name} if you are off-roling or playing without comms: at ${hero.difficulty}/5 mechanical difficulty, dropping a single cooldown into ${hero.counters} turns fights into an instant 5v6.`;
  }
  if (hero.role === 'Vanguard') {
    return `Swap off ${hero.name} when the enemy locks ${hero.counters} and your backline refuses to adjust — forcing ${hero.name} into hard counters drains both Strategists' cooldowns before the objective opens.`;
  }
  if (hero.role === 'Strategist') {
    return `Skip ${hero.name} if your co-Strategist also lacks a defensive immortality ult or the enemy runs ${hero.counters} uncontested — surviving dive bursts matters more than raw scoreboard healing.`;
  }
  return `Swap off ${hero.name} if the enemy locks ${hero.counters} and denies your ${hero.teamUp} angles — forcing unfavorable Duelist trades feeds enemy Strategist ult charge.`;
}

export function getSoloVsCompDelta(hero: RivalsHero): string {
  const rankOrder: Record<TierKey, number> = { S: 5, A: 4, B: 3, C: 2, D: 1 };
  const diff = rankOrder[hero.tierSolo] - rankOrder[hero.tierS105];
  if (diff > 0) {
    return `${hero.name} climbs from ${hero.tierS105}-Tier in coordinated play to ${hero.tierSolo}-Tier in Solo Queue because uncoordinated lobbies struggle to punish ${hero.strengths.toLowerCase()}.`;
  }
  if (diff < 0) {
    return `${hero.name} drops from ${hero.tierS105}-Tier in stack play to ${hero.tierSolo}-Tier in Solo Queue because getting full value out of ${hero.teamUp} requires tighter timing and teammate follow-up.`;
  }
  return `${hero.name} holds steady at ${hero.tierS105}-Tier across both coordinated stacks and Solo Queue, making them a dependable blind pick whenever ${hero.counters.toLowerCase()} are banned or absent.`;
}
