export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Bounds2D {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface TreadmillStation {
  id: string;
  name: string;
  tier: number;
  island: 'left' | 'right';
  position: Vec3;
  size: Vec3;
  mphPerSecond: number;
  requiredMph: number;
  accentColor: string;
}

export interface ShoeUpgrade {
  id: string;
  name: string;
  tier: number;
  position: Vec3;
  multiplier: number;
  winCost: number;
  primaryColor: string;
  trailColor: string;
}

export type PetRarity =
  | 'Common'
  | 'Rare'
  | 'Epic'
  | 'Legendary'
  | 'Mythic'
  | 'Exotic'
  | 'Secret';

export interface PetCatalogEntry {
  id: string;
  name: string;
  rarity: PetRarity;
  speciesIndex: number;
  bodyColor: string;
  crestColor: string;
  bonusMph: number;
}

export interface EggPetDrop {
  petId: string;
  chancePercent: number;
}

export interface EggStation {
  id: string;
  name: string;
  position: Vec3;
  winCost: number;
  petBonusMph: number;
  shellColor: string;
  spotColor: string;
  drops: EggPetDrop[];
}

export interface PartnerStation {
  id: string;
  name: string;
  position: Vec3;
  winCost: number;
  bonusMultiplier: number;
  accentColor: string;
}

export interface GamepassItem {
  id: string;
  name: string;
  description: string;
  robuxCost: number;
  gradient: string;
  iconType:
    | 'speed'
    | 'wins'
    | 'lucky'
    | 'extra-lucky'
    | 'ultra-lucky'
    | 'vip'
    | 'pets'
    | 'magic'
    | 'secret-hunter'
    | 'fast-hatch'
    | 'six-hatch';
}

export interface WorldPortal {
  id: string;
  name: string;
  position: Vec3;
  requiredWins: number;
  accentColor: string;
}

export interface TrackMilestone {
  id: string;
  label: string;
  shortLabel: string;
  z: number;
  winReward: number;
  accentColor: string;
}

export interface InteractiveZone {
  type: 'treadmill' | 'shoe' | 'egg' | 'partner' | 'race-start' | 'portal' | 'pet-index';
  id: string;
  label: string;
  sublabel: string;
  distance: number;
}

export const ARENA_CONSTANTS = {
  plazaBounds: { minX: -32, maxX: 32, minZ: -24, maxZ: 28 } as Bounds2D,
  spawnPosition: { x: 0, y: 0, z: -2 } as Vec3,
  spawnYaw: 0, // Facing -Z straight toward Checkered Gate & 26,000-Stud Blue Highway
  raceStartZ: -24,
  raceFinishZ: -26024, // 5x longer (26,000 studs)
  trackLengthStuds: 26000,
  trackBounds: { minX: -7.2, maxX: 7.2, minZ: -26040, maxZ: -24 } as Bounds2D,
  playerRadius: 0.75,
  interactionRadius: 4.2,
  eggUiRadius: 5.8,
  petIndexPosition: { x: 24.5, y: 0.08, z: 5.5 } as Vec3,
  normalWalkSpeed: 16,
  defaultMaxEquippedPets: 3,
  defaultMaxPetStorage: 50,
};

// Two symmetric 3x2 Treadmill Islands with balanced, rewarding progression
export const TREADMILL_STATIONS: TreadmillStation[] = [
  {
    id: 'tm-emerald',
    name: 'Starter Emerald Belt',
    tier: 1,
    island: 'left',
    position: { x: -7, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 3,
    requiredMph: 0,
    accentColor: '#22c55e',
  },
  {
    id: 'tm-crimson',
    name: 'Crimson Sprint',
    tier: 2,
    island: 'left',
    position: { x: -12, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 7,
    requiredMph: 30,
    accentColor: '#ef4444',
  },
  {
    id: 'tm-gold',
    name: 'Solar Gold',
    tier: 3,
    island: 'left',
    position: { x: -17, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 15,
    requiredMph: 90,
    accentColor: '#eab308',
  },
  {
    id: 'tm-magenta',
    name: 'Neon Pulse',
    tier: 4,
    island: 'left',
    position: { x: -7, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 30,
    requiredMph: 220,
    accentColor: '#ec4899',
  },
  {
    id: 'tm-inferno',
    name: 'Inferno Core',
    tier: 5,
    island: 'left',
    position: { x: -12, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 60,
    requiredMph: 500,
    accentColor: '#f97316',
  },
  {
    id: 'tm-cobalt',
    name: 'Azure Surge',
    tier: 6,
    island: 'left',
    position: { x: -17, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 120,
    requiredMph: 1000,
    accentColor: '#0ea5e9',
  },
  {
    id: 'tm-cryo',
    name: 'Cryo Glide',
    tier: 7,
    island: 'right',
    position: { x: 7, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 240,
    requiredMph: 2000,
    accentColor: '#06b6d4',
  },
  {
    id: 'tm-jade',
    name: 'Jade Velocity',
    tier: 8,
    island: 'right',
    position: { x: 12, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 460,
    requiredMph: 4000,
    accentColor: '#10b981',
  },
  {
    id: 'tm-rose',
    name: 'Hyper Rose',
    tier: 9,
    island: 'right',
    position: { x: 17, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 850,
    requiredMph: 8000,
    accentColor: '#f43f5e',
  },
  {
    id: 'tm-titanium',
    name: 'Titanium Rail',
    tier: 10,
    island: 'right',
    position: { x: 7, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 1600,
    requiredMph: 15000,
    accentColor: '#e2e8f0',
  },
  {
    id: 'tm-void',
    name: 'Plasma Violet',
    tier: 11,
    island: 'right',
    position: { x: 12, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 3000,
    requiredMph: 28000,
    accentColor: '#a855f7',
  },
  {
    id: 'tm-apex',
    name: 'Apex Amber',
    tier: 12,
    island: 'right',
    position: { x: 17, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 5800,
    requiredMph: 50000,
    accentColor: '#f59e0b',
  },
];

// Left Red Carpet Strip: 4 Distinct Shoes with varied treadmill multipliers
export const SHOE_UPGRADES: ShoeUpgrade[] = [
  {
    id: 'shoe-starter',
    name: 'Azure Runners',
    tier: 1,
    position: { x: -24.5, y: 0.08, z: 0 },
    multiplier: 1,
    winCost: 0,
    primaryColor: '#0ea5e9',
    trailColor: '#38bdf8',
  },
  {
    id: 'shoe-volt',
    name: 'Emerald Bolts',
    tier: 2,
    position: { x: -24.5, y: 0.08, z: -4 },
    multiplier: 1.8,
    winCost: 3,
    primaryColor: '#22c55e',
    trailColor: '#4ade80',
  },
  {
    id: 'shoe-crimson',
    name: 'Crimson Jets',
    tier: 3,
    position: { x: -24.5, y: 0.08, z: -8 },
    multiplier: 3.2,
    winCost: 10,
    primaryColor: '#ef4444',
    trailColor: '#fb7185',
  },
  {
    id: 'shoe-solar',
    name: 'Solar Flares',
    tier: 4,
    position: { x: -24.5, y: 0.08, z: -12 },
    multiplier: 6.0,
    winCost: 28,
    primaryColor: '#f59e0b',
    trailColor: '#fbbf24',
  },
];

export const PET_RARITIES: PetRarity[] = [
  'Common',
  'Rare',
  'Epic',
  'Legendary',
  'Mythic',
  'Exotic',
  'Secret',
];

export const PET_CATALOG: PetCatalogEntry[] = [
  // Common (Blue)
  { id: 'cat-pup', name: 'Starter Pup', rarity: 'Common', speciesIndex: 0, bodyColor: '#d97706', crestColor: '#fbbf24', bonusMph: 0.1 },
  { id: 'cat-bunny', name: 'Cloud Bunny', rarity: 'Common', speciesIndex: 1, bodyColor: '#f8fafc', crestColor: '#fb7185', bonusMph: 0.2 },
  { id: 'cat-bot', name: 'Volt Cube', rarity: 'Common', speciesIndex: 2, bodyColor: '#334155', crestColor: '#f97316', bonusMph: 0.25 },
  { id: 'cat-shiba', name: 'Sun Shiba', rarity: 'Common', speciesIndex: 3, bodyColor: '#fde68a', crestColor: '#f59e0b', bonusMph: 0.3 },
  { id: 'cat-bear', name: 'Frost Cub', rarity: 'Common', speciesIndex: 4, bodyColor: '#e2e8f0', crestColor: '#ef4444', bonusMph: 0.35 },
  { id: 'cat-hound', name: 'Dash Hound', rarity: 'Common', speciesIndex: 0, bodyColor: '#b45309', crestColor: '#fde047', bonusMph: 0.4 },
  { id: 'cat-mouse', name: 'Sprint Mouse', rarity: 'Common', speciesIndex: 5, bodyColor: '#94a3b8', crestColor: '#f472b6', bonusMph: 0.45 },
  { id: 'cat-crate', name: 'Crate Pup', rarity: 'Common', speciesIndex: 2, bodyColor: '#92400e', crestColor: '#facc15', bonusMph: 0.5 },

  // Rare (Green)
  { id: 'cat-deer', name: 'Ember Deer', rarity: 'Rare', speciesIndex: 6, bodyColor: '#1e293b', crestColor: '#fb923c', bonusMph: 0.65 },
  { id: 'cat-jade', name: 'Jade Hopper', rarity: 'Rare', speciesIndex: 1, bodyColor: '#22c55e', crestColor: '#bef264', bonusMph: 0.75 },
  { id: 'cat-spark', name: 'Spark Fox', rarity: 'Rare', speciesIndex: 3, bodyColor: '#0ea5e9', crestColor: '#fde047', bonusMph: 0.85 },
  { id: 'cat-armored', name: 'Iron Crate', rarity: 'Rare', speciesIndex: 2, bodyColor: '#78350f', crestColor: '#cbd5e1', bonusMph: 0.95 },

  // Epic (Magenta/Purple)
  { id: 'cat-bat', name: 'Shadow Bat', rarity: 'Epic', speciesIndex: 7, bodyColor: '#1e1b4b', crestColor: '#a855f7', bonusMph: 1.2 },
  { id: 'cat-crab', name: 'Turbo Crab', rarity: 'Epic', speciesIndex: 8, bodyColor: '#ef4444', crestColor: '#fb7185', bonusMph: 1.45 },
  { id: 'cat-nebula', name: 'Nebula Pup', rarity: 'Epic', speciesIndex: 0, bodyColor: '#7e22ce', crestColor: '#38bdf8', bonusMph: 1.65 },
  { id: 'cat-pulse', name: 'Pulse Lynx', rarity: 'Epic', speciesIndex: 3, bodyColor: '#ec4899', crestColor: '#fde047', bonusMph: 1.85 },

  // Legendary (Gold)
  { id: 'cat-golem', name: 'Crystal Golem', rarity: 'Legendary', speciesIndex: 9, bodyColor: '#94a3b8', crestColor: '#c084fc', bonusMph: 2.4 },
  { id: 'cat-arachnid', name: 'Cyber Spider', rarity: 'Legendary', speciesIndex: 8, bodyColor: '#0f172a', crestColor: '#38bdf8', bonusMph: 2.9 },
  { id: 'cat-solar', name: 'Solar Drake', rarity: 'Legendary', speciesIndex: 6, bodyColor: '#f59e0b', crestColor: '#fef08a', bonusMph: 3.4 },
  { id: 'cat-lion', name: 'Gold Lion', rarity: 'Legendary', speciesIndex: 4, bodyColor: '#fbbf24', crestColor: '#f97316', bonusMph: 3.8 },

  // Mythic (Purple)
  { id: 'cat-inferno', name: 'Inferno Mech', rarity: 'Mythic', speciesIndex: 8, bodyColor: '#dc2626', crestColor: '#facc15', bonusMph: 4.8 },
  { id: 'cat-void', name: 'Void Stag', rarity: 'Mythic', speciesIndex: 6, bodyColor: '#312e81', crestColor: '#e879f9', bonusMph: 5.5 },
  { id: 'cat-astro', name: 'Astro Bear', rarity: 'Mythic', speciesIndex: 4, bodyColor: '#6d28d9', crestColor: '#38bdf8', bonusMph: 6.2 },

  // Exotic (Red)
  { id: 'cat-apex', name: 'Apex Dragon', rarity: 'Exotic', speciesIndex: 6, bodyColor: '#b91c1c', crestColor: '#fde047', bonusMph: 8.5 },
  { id: 'cat-crimson', name: 'Crimson Fiend', rarity: 'Exotic', speciesIndex: 7, bodyColor: '#991b1b', crestColor: '#fb923c', bonusMph: 9.8 },

  // Secret (Emerald)
  { id: 'cat-velocity', name: 'Velocity Phantom', rarity: 'Secret', speciesIndex: 9, bodyColor: '#10b981', crestColor: '#fef08a', bonusMph: 15.0 },
  { id: 'cat-hyper', name: 'Hyperion Core', rarity: 'Secret', speciesIndex: 2, bodyColor: '#059669', crestColor: '#38bdf8', bonusMph: 20.0 },
];

// Right Red Carpet Strip (Front): Pet Eggs (each with 9 drops for 3x3 floating Egg UI)
export const EGG_STATIONS: EggStation[] = [
  {
    id: 'egg-meadow',
    name: 'Sprint Egg',
    position: { x: 24.5, y: 0.08, z: -1 },
    winCost: 1,
    petBonusMph: 0.4,
    shellColor: '#38bdf8',
    spotColor: '#e0f2fe',
    drops: [
      { petId: 'cat-pup', chancePercent: 28.01 },
      { petId: 'cat-bunny', chancePercent: 25 },
      { petId: 'cat-shiba', chancePercent: 23 },
      { petId: 'cat-bear', chancePercent: 18 },
      { petId: 'cat-deer', chancePercent: 5.6 },
      { petId: 'cat-bat', chancePercent: 0.25 },
      { petId: 'cat-golem', chancePercent: 0.1 },
      { petId: 'cat-inferno', chancePercent: 0.03 },
      { petId: 'cat-velocity', chancePercent: 0.01 },
    ],
  },
  {
    id: 'egg-golden',
    name: 'Trophy Egg',
    position: { x: 24.5, y: 0.08, z: -6 },
    winCost: 5,
    petBonusMph: 1.2,
    shellColor: '#f59e0b',
    spotColor: '#fef3c7',
    drops: [
      { petId: 'cat-hound', chancePercent: 28.01 },
      { petId: 'cat-mouse', chancePercent: 25 },
      { petId: 'cat-jade', chancePercent: 23 },
      { petId: 'cat-armored', chancePercent: 18 },
      { petId: 'cat-bat', chancePercent: 5.6 },
      { petId: 'cat-golem', chancePercent: 0.25 },
      { petId: 'cat-arachnid', chancePercent: 0.1 },
      { petId: 'cat-crab', chancePercent: 0.03 },
      { petId: 'cat-hyper', chancePercent: 0.01 },
    ],
  },
];

// Back-Right Red Carpet Strip: 3 Distinct Allies with different treadmill multipliers
export const PARTNER_STATIONS: PartnerStation[] = [
  {
    id: 'partner-dash',
    name: 'Volt Ally',
    position: { x: 19.8, y: 0.08, z: -17.5 },
    winCost: 4,
    bonusMultiplier: 1.4,
    accentColor: '#38bdf8',
  },
  {
    id: 'partner-blaze',
    name: 'Blaze Ally',
    position: { x: 23.4, y: 0.08, z: -17.5 },
    winCost: 12,
    bonusMultiplier: 2.2,
    accentColor: '#facc15',
  },
  {
    id: 'partner-apex',
    name: 'Apex Ally',
    position: { x: 27.0, y: 0.08, z: -17.5 },
    winCost: 30,
    bonusMultiplier: 3.5,
    accentColor: '#ec4899',
  },
];

// Gamepass Shop Catalog
export const GAMEPASS_CATALOG: GamepassItem[] = [
  {
    id: 'gp-2x-speed',
    name: '2x Speed',
    description: 'Earn x2 Speed on treadmills!',
    robuxCost: 199,
    gradient: 'from-cyan-300 to-blue-500',
    iconType: 'speed',
  },
  {
    id: 'gp-2x-wins',
    name: '2x Wins',
    description: 'Earn x2 Wins from every gate!',
    robuxCost: 299,
    gradient: 'from-amber-300 to-orange-500',
    iconType: 'wins',
  },
  {
    id: 'gp-lucky',
    name: 'Lucky Eggs',
    description: '+100% Egg Luck for better pets!',
    robuxCost: 79,
    gradient: 'from-lime-300 to-emerald-500',
    iconType: 'lucky',
  },
  {
    id: 'gp-extra-lucky',
    name: 'Extra Lucky',
    description: '+250% Egg Luck for rare pets!',
    robuxCost: 399,
    gradient: 'from-indigo-400 to-violet-600',
    iconType: 'extra-lucky',
  },
  {
    id: 'gp-ultra-lucky',
    name: 'Ultra Lucky',
    description: '+400% Egg Luck & Mythic odds!',
    robuxCost: 895,
    gradient: 'from-fuchsia-400 to-pink-600',
    iconType: 'ultra-lucky',
  },
  {
    id: 'gp-secret-hunter',
    name: 'Secret Hunter',
    description: 'x3 Secret & Exotic pet hatch chance!',
    robuxCost: 1995,
    gradient: 'from-slate-600 to-slate-900',
    iconType: 'secret-hunter',
  },
  {
    id: 'gp-fast-hatch',
    name: 'Fast Hatch',
    description: '2x Faster egg hatching speed!',
    robuxCost: 79,
    gradient: 'from-violet-400 to-purple-700',
    iconType: 'fast-hatch',
  },
  {
    id: 'gp-six-hatch',
    name: 'Six Hatch',
    description: 'Open 6 eggs at once instead of 3!',
    robuxCost: 445,
    gradient: 'from-emerald-400 to-green-600',
    iconType: 'six-hatch',
  },
  {
    id: 'gp-vip',
    name: 'VIP Pass',
    description: 'x1.5 Speed & +2 Bonus Wins!',
    robuxCost: 499,
    gradient: 'from-yellow-300 via-amber-400 to-rose-500',
    iconType: 'vip',
  },
  {
    id: 'gp-plus3-pets',
    name: '+3 Pets Equipped',
    description: 'Equip 3 more pets at once!',
    robuxCost: 249,
    gradient: 'from-purple-400 to-cyan-500',
    iconType: 'pets',
  },
  {
    id: 'gp-magic-eggs',
    name: 'Magic Eggs',
    description: 'Chance for Golden & Rainbow pets!',
    robuxCost: 349,
    gradient: 'from-rose-400 via-amber-300 to-cyan-400',
    iconType: 'magic',
  },
];

// Back-Left Energy Shrine / World Portal
export const WORLD_PORTALS: WorldPortal[] = [
  {
    id: 'portal-energy-core',
    name: 'Velocity Energy Core',
    position: { x: -21.5, y: 0.08, z: -18 },
    requiredWins: 8,
    accentColor: '#38bdf8',
  },
];

// 10 Progressive Milestone Gates spanning the full 26,000-stud track
export const TRACK_MILESTONES: TrackMilestone[] = [
  { id: 'gate-2500', label: '2,500 Studs', shortLabel: '2.5K', z: -2524, winReward: 1, accentColor: '#38bdf8' },
  { id: 'gate-5000', label: '5,000 Studs', shortLabel: '5K', z: -5024, winReward: 2, accentColor: '#22c55e' },
  { id: 'gate-7500', label: '7,500 Studs', shortLabel: '7.5K', z: -7524, winReward: 4, accentColor: '#10b981' },
  { id: 'gate-10000', label: '10,000 Studs', shortLabel: '10K', z: -10024, winReward: 6, accentColor: '#84cc16' },
  { id: 'gate-13000', label: '13,000 Studs', shortLabel: '13K', z: -13024, winReward: 8, accentColor: '#eab308' },
  { id: 'gate-16000', label: '16,000 Studs', shortLabel: '16K', z: -16024, winReward: 11, accentColor: '#f97316' },
  { id: 'gate-19000', label: '19,000 Studs', shortLabel: '19K', z: -19024, winReward: 15, accentColor: '#ef4444' },
  { id: 'gate-22000', label: '22,000 Studs', shortLabel: '22K', z: -22024, winReward: 20, accentColor: '#ec4899' },
  { id: 'gate-24000', label: '24,000 Studs', shortLabel: '24K', z: -24024, winReward: 26, accentColor: '#a855f7' },
  { id: 'gate-finish', label: '26,000 Finish', shortLabel: '26K', z: -26024, winReward: 40, accentColor: '#fbbf24' },
];

export function isInsideBounds2D(x: number, z: number, b: Bounds2D, margin = 0): boolean {
  return x >= b.minX - margin && x <= b.maxX + margin && z >= b.minZ - margin && z <= b.maxZ + margin;
}

export function isOnPlayableGround(x: number, z: number): boolean {
  const inPlaza = isInsideBounds2D(x, z, ARENA_CONSTANTS.plazaBounds, 0.5);
  const inTrack = isInsideBounds2D(x, z, ARENA_CONSTANTS.trackBounds, 0.5);
  return inPlaza || inTrack;
}

export function clampPlayerToPlayableBounds(x: number, z: number): { x: number; z: number } {
  const r = ARENA_CONSTANTS.playerRadius;
  if (z > -24) {
    return {
      x: Math.max(ARENA_CONSTANTS.plazaBounds.minX + r, Math.min(ARENA_CONSTANTS.plazaBounds.maxX - r, x)),
      z: Math.max(-24, Math.min(ARENA_CONSTANTS.plazaBounds.maxZ - r, z)),
    };
  }
  return {
    x: Math.max(ARENA_CONSTANTS.trackBounds.minX + r, Math.min(ARENA_CONSTANTS.trackBounds.maxX - r, x)),
    z: Math.max(ARENA_CONSTANTS.trackBounds.minZ + r, Math.min(ARENA_CONSTANTS.plazaBounds.maxZ - r, z)),
  };
}

export function getGroundHeightAt(x: number, z: number): number {
  const onLeftIsland = x >= -19.5 && x <= -4.5 && z >= 2.2 && z <= 16.8;
  const onRightIsland = x >= 4.5 && x <= 19.5 && z >= 2.2 && z <= 16.8;
  if (onLeftIsland || onRightIsland) {
    return 0.16;
  }
  const onLeftCarpet = x >= -27 && x <= -22 && z >= -14.5 && z <= 2.5;
  const onRightCarpet = x >= 22 && x <= 27 && z >= -9 && z <= 2;
  const onPartnerCarpet = x >= 17.5 && x <= 29 && z >= -20 && z <= -15;
  if (onLeftCarpet || onRightCarpet || onPartnerCarpet) {
    return 0.08;
  }
  if (z <= -24 && Math.abs(x) <= 7.5) {
    return 0.06;
  }
  return 0;
}

export function calculateTrainingGain(
  baseMphPerSecond: number,
  shoeMultiplier: number,
  bonusMultiplier: number,
  dt: number
): number {
  if (!Number.isFinite(baseMphPerSecond) || !Number.isFinite(dt) || dt <= 0) {
    return 0;
  }
  return baseMphPerSecond * Math.max(1, shoeMultiplier) * Math.max(1, bonusMultiplier) * dt;
}

export function calculateWorldMoveSpeed(mph: number, isRacing = true): number {
  if (!isRacing) {
    return ARENA_CONSTANTS.normalWalkSpeed;
  }
  const safeMph = Math.max(1, Number.isFinite(mph) ? mph : 1);
  return Math.min(3400, 65 + Math.pow(safeMph, 0.74) * 5.2);
}

export function calculateRampedRaceSpeed(
  mph: number,
  isRacing: boolean,
  rampProgress: number
): number {
  const normal = ARENA_CONSTANTS.normalWalkSpeed;
  if (!isRacing) {
    return normal;
  }
  const maxRaceSpeed = calculateWorldMoveSpeed(mph, true);
  const t = Math.max(0, Math.min(1, Number.isFinite(rampProgress) ? rampProgress : 0));
  const eased = Math.pow(t, 1.35);
  return normal + (maxRaceSpeed - normal) * eased;
}

export function findNearestInteractiveZone(
  x: number,
  z: number,
  currentMph: number,
  equippedShoeId: string,
  ownedShoeIds: string[],
  wins: number
): InteractiveZone | null {
  let best: InteractiveZone | null = null;
  let bestDist = ARENA_CONSTANTS.interactionRadius;

  for (const tm of TREADMILL_STATIONS) {
    const d = Math.hypot(x - tm.position.x, z - tm.position.z);
    if (d < bestDist) {
      bestDist = d;
      const locked = currentMph < tm.requiredMph;
      best = {
        type: 'treadmill',
        id: tm.id,
        label: locked ? `${tm.name} (Need ${tm.requiredMph} MPH)` : `Train on ${tm.name}`,
        sublabel: `+${tm.mphPerSecond} base MPH/s`,
        distance: d,
      };
    }
  }

  for (const shoe of SHOE_UPGRADES) {
    const d = Math.hypot(x - shoe.position.x, z - shoe.position.z);
    if (d < bestDist) {
      bestDist = d;
      const owned = ownedShoeIds.includes(shoe.id);
      const equipped = equippedShoeId === shoe.id;
      best = {
        type: 'shoe',
        id: shoe.id,
        label: equipped
          ? `${shoe.name} (Equipped)`
          : owned
            ? `Equip ${shoe.name}`
            : `Unlock ${shoe.name} (${shoe.winCost} Wins)`,
        sublabel: `x${shoe.multiplier} Treadmill Gain`,
        distance: d,
      };
    }
  }

  for (const egg of EGG_STATIONS) {
    const d = Math.hypot(x - egg.position.x, z - egg.position.z);
    if (d < bestDist) {
      bestDist = d;
      best = {
        type: 'egg',
        id: egg.id,
        label: `Hatch ${egg.name} (${egg.winCost} Wins)`,
        sublabel: `+${Math.round(egg.petBonusMph * 100)}% Companion Boost`,
        distance: d,
      };
    }
  }

  for (const partner of PARTNER_STATIONS) {
    const d = Math.hypot(x - partner.position.x, z - partner.position.z);
    if (d < bestDist) {
      bestDist = d;
      best = {
        type: 'partner',
        id: partner.id,
        label: `Recruit ${partner.name} (${partner.winCost} Wins)`,
        sublabel: `x${partner.bonusMultiplier} Ally Treadmill Boost`,
        distance: d,
      };
    }
  }

  for (const portal of WORLD_PORTALS) {
    const d = Math.hypot(x - portal.position.x, z - portal.position.z);
    if (d < bestDist) {
      bestDist = d;
      best = {
        type: 'portal',
        id: portal.id,
        label: wins >= portal.requiredWins ? `${portal.name} Ready` : `${portal.name} (${portal.requiredWins} Wins)`,
        sublabel: wins >= portal.requiredWins ? '+100 Bonus MPH Surge' : 'Earn Wins on the Blue Highway to unlock',
        distance: d,
      };
    }
  }

  const indexBoothDist = Math.hypot(
    x - ARENA_CONSTANTS.petIndexPosition.x,
    z - ARENA_CONSTANTS.petIndexPosition.z
  );
  if (indexBoothDist < bestDist) {
    bestDist = indexBoothDist;
    best = {
      type: 'pet-index',
      id: 'pet-index',
      label: 'Open Pet Index',
      sublabel: 'View discovered pets & bonus %',
      distance: indexBoothDist,
    };
  }

  const raceGateDist = Math.abs(z - ARENA_CONSTANTS.raceStartZ);
  if (Math.abs(x) <= 7.5 && raceGateDist < 4.2 && raceGateDist < bestDist) {
    best = {
      type: 'race-start',
      id: 'blue-highway',
      label: 'Start 26,000-Stud Sprint',
      sublabel: 'Cross Checkered Arch for progressive Wins',
      distance: raceGateDist,
    };
  }

  return best;
}

export interface LayoutValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateBlueprintLayout(): LayoutValidationResult {
  const errors: string[] = [];

  const allBoxes: Array<{ id: string; x: number; z: number; halfX: number; halfZ: number }> = [
    ...TREADMILL_STATIONS.map((t) => ({
      id: t.id,
      x: t.position.x,
      z: t.position.z,
      halfX: t.size.x / 2,
      halfZ: t.size.z / 2,
    })),
    ...SHOE_UPGRADES.map((s) => ({
      id: s.id,
      x: s.position.x,
      z: s.position.z,
      halfX: 1.4,
      halfZ: 1.4,
    })),
    ...EGG_STATIONS.map((e) => ({
      id: e.id,
      x: e.position.x,
      z: e.position.z,
      halfX: 1.4,
      halfZ: 1.4,
    })),
    ...PARTNER_STATIONS.map((p) => ({
      id: p.id,
      x: p.position.x,
      z: p.position.z,
      halfX: 1.4,
      halfZ: 1.4,
    })),
    ...WORLD_PORTALS.map((p) => ({
      id: p.id,
      x: p.position.x,
      z: p.position.z,
      halfX: 2.2,
      halfZ: 2.2,
    })),
  ];

  for (const box of allBoxes) {
    const distFromSpawn = Math.hypot(
      box.x - ARENA_CONSTANTS.spawnPosition.x,
      box.z - ARENA_CONSTANTS.spawnPosition.z
    );
    if (distFromSpawn < 5) {
      errors.push(`Station ${box.id} is too close to spawn (${distFromSpawn.toFixed(2)}m)`);
    }
    if (!isOnPlayableGround(box.x, box.z)) {
      errors.push(`Station ${box.id} is outside playable ground`);
    }
  }

  for (let i = 0; i < allBoxes.length; i++) {
    for (let j = i + 1; j < allBoxes.length; j++) {
      const a = allBoxes[i];
      const b = allBoxes[j];
      const overlapX = Math.abs(a.x - b.x) < a.halfX + b.halfX + 0.5;
      const overlapZ = Math.abs(a.z - b.z) < a.halfZ + b.halfZ + 0.5;
      if (overlapX && overlapZ) {
        errors.push(`Stations ${a.id} and ${b.id} overlap or lack 0.5m clearance`);
      }
    }
  }

  for (const m of TRACK_MILESTONES) {
    if (m.z >= ARENA_CONSTANTS.raceStartZ) {
      errors.push(`Milestone ${m.id} must be ahead (-Z) of startZ`);
    }
  }

  return { valid: errors.length === 0, errors };
}
