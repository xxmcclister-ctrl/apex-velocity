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

export interface EggStation {
  id: string;
  name: string;
  position: Vec3;
  winCost: number;
  petBonusMph: number;
  shellColor: string;
  spotColor: string;
}

export interface PartnerStation {
  id: string;
  name: string;
  position: Vec3;
  winCost: number;
  bonusMultiplier: number;
  accentColor: string;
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
  z: number;
  winReward: number;
  accentColor: string;
}

export interface InteractiveZone {
  type: 'treadmill' | 'shoe' | 'egg' | 'partner' | 'race-start' | 'portal';
  id: string;
  label: string;
  sublabel: string;
  distance: number;
}

export const ARENA_CONSTANTS = {
  plazaBounds: { minX: -32, maxX: 32, minZ: -24, maxZ: 28 } as Bounds2D,
  spawnPosition: { x: 0, y: 0, z: -2 } as Vec3,
  spawnYaw: 0, // Facing -Z straight toward the Checkered Gate & 5,200-Stud Blue Highway
  raceStartZ: -24,
  raceFinishZ: -5224,
  trackLengthStuds: 5200,
  trackBounds: { minX: -7.2, maxX: 7.2, minZ: -5240, maxZ: -24 } as Bounds2D,
  playerRadius: 0.75,
  interactionRadius: 4.2,
};

// Two symmetric 3x2 Treadmill Islands (Left = Starter->Volt, Right = Plasma->Solar)
export const TREADMILL_STATIONS: TreadmillStation[] = [
  // Left Checker Island (Starter at inner-front x=-7, z=6 closest to spawn!)
  {
    id: 'tm-emerald',
    name: 'Starter Emerald Belt',
    tier: 1,
    island: 'left',
    position: { x: -7, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 6,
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
    mphPerSecond: 12,
    requiredMph: 20,
    accentColor: '#ef4444',
  },
  {
    id: 'tm-gold',
    name: 'Solar Gold',
    tier: 3,
    island: 'left',
    position: { x: -17, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 24,
    requiredMph: 55,
    accentColor: '#eab308',
  },
  {
    id: 'tm-magenta',
    name: 'Neon Pulse',
    tier: 4,
    island: 'left',
    position: { x: -7, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 45,
    requiredMph: 120,
    accentColor: '#ec4899',
  },
  {
    id: 'tm-inferno',
    name: 'Inferno Core',
    tier: 5,
    island: 'left',
    position: { x: -12, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 85,
    requiredMph: 240,
    accentColor: '#f97316',
  },
  {
    id: 'tm-cobalt',
    name: 'Azure Surge',
    tier: 6,
    island: 'left',
    position: { x: -17, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 150,
    requiredMph: 420,
    accentColor: '#0ea5e9',
  },

  // Right Checker Island (x: 7, 12, 17 | z: 6, 13)
  {
    id: 'tm-cryo',
    name: 'Cryo Glide',
    tier: 7,
    island: 'right',
    position: { x: 7, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 260,
    requiredMph: 700,
    accentColor: '#06b6d4',
  },
  {
    id: 'tm-jade',
    name: 'Jade Velocity',
    tier: 8,
    island: 'right',
    position: { x: 12, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 420,
    requiredMph: 1100,
    accentColor: '#10b981',
  },
  {
    id: 'tm-rose',
    name: 'Hyper Rose',
    tier: 9,
    island: 'right',
    position: { x: 17, y: 0.16, z: 6 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 700,
    requiredMph: 1800,
    accentColor: '#f43f5e',
  },
  {
    id: 'tm-titanium',
    name: 'Titanium Rail',
    tier: 10,
    island: 'right',
    position: { x: 7, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 1200,
    requiredMph: 3000,
    accentColor: '#e2e8f0',
  },
  {
    id: 'tm-void',
    name: 'Plasma Violet',
    tier: 11,
    island: 'right',
    position: { x: 12, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 2000,
    requiredMph: 5000,
    accentColor: '#a855f7',
  },
  {
    id: 'tm-apex',
    name: 'Apex Amber',
    tier: 12,
    island: 'right',
    position: { x: 17, y: 0.16, z: 13 },
    size: { x: 3.1, y: 0.42, z: 4.6 },
    mphPerSecond: 3500,
    requiredMph: 8500,
    accentColor: '#f59e0b',
  },
];

// Left Red Carpet Strip: OP Shoes
export const SHOE_UPGRADES: ShoeUpgrade[] = [
  {
    id: 'shoe-starter',
    name: 'Azure Runners',
    tier: 1,
    position: { x: -24.5, y: 0.08, z: -2 },
    multiplier: 1,
    winCost: 0,
    primaryColor: '#0ea5e9',
    trailColor: '#38bdf8',
  },
  {
    id: 'shoe-volt',
    name: 'Emerald Bolts',
    tier: 2,
    position: { x: -24.5, y: 0.08, z: -7 },
    multiplier: 2.5,
    winCost: 2,
    primaryColor: '#22c55e',
    trailColor: '#4ade80',
  },
  {
    id: 'shoe-solar',
    name: 'Solar Flares',
    tier: 3,
    position: { x: -24.5, y: 0.08, z: -12 },
    multiplier: 6,
    winCost: 6,
    primaryColor: '#f59e0b',
    trailColor: '#fbbf24',
  },
];

// Right Red Carpet Strip (Front): Pet Eggs
export const EGG_STATIONS: EggStation[] = [
  {
    id: 'egg-meadow',
    name: 'Sprint Egg',
    position: { x: 24.5, y: 0.08, z: -1 },
    winCost: 1,
    petBonusMph: 0.5,
    shellColor: '#38bdf8',
    spotColor: '#e0f2fe',
  },
  {
    id: 'egg-golden',
    name: 'Trophy Egg',
    position: { x: 24.5, y: 0.08, z: -6 },
    winCost: 4,
    petBonusMph: 1.5,
    shellColor: '#f59e0b',
    spotColor: '#fef3c7',
  },
];

// Back-Right Red Carpet Strip: Partners
export const PARTNER_STATIONS: PartnerStation[] = [
  {
    id: 'partner-dash',
    name: 'Volt Partner',
    position: { x: 21, y: 0.08, z: -17.5 },
    winCost: 3,
    bonusMultiplier: 1.5,
    accentColor: '#38bdf8',
  },
  {
    id: 'partner-blaze',
    name: 'Solar Partner',
    position: { x: 25.5, y: 0.08, z: -17.5 },
    winCost: 8,
    bonusMultiplier: 2.5,
    accentColor: '#facc15',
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

export const TRACK_MILESTONES: TrackMilestone[] = [
  { id: 'gate-500', label: '500 Studs', z: -524, winReward: 1, accentColor: '#38bdf8' },
  { id: 'gate-1000', label: '1,000 Studs', z: -1024, winReward: 2, accentColor: '#22c55e' },
  { id: 'gate-1500', label: '1,500 Studs', z: -1524, winReward: 3, accentColor: '#10b981' },
  { id: 'gate-2000', label: '2,000 Studs', z: -2024, winReward: 4, accentColor: '#84cc16' },
  { id: 'gate-2500', label: '2,500 Studs', z: -2524, winReward: 5, accentColor: '#eab308' },
  { id: 'gate-3000', label: '3,000 Studs', z: -3024, winReward: 6, accentColor: '#f97316' },
  { id: 'gate-3500', label: '3,500 Studs', z: -3524, winReward: 8, accentColor: '#ef4444' },
  { id: 'gate-4000', label: '4,000 Studs', z: -4024, winReward: 10, accentColor: '#ec4899' },
  { id: 'gate-4500', label: '4,500 Studs', z: -4524, winReward: 12, accentColor: '#a855f7' },
  { id: 'gate-finish', label: '5,200 Finish', z: -5224, winReward: 20, accentColor: '#fbbf24' },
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
  // Left & Right stepped Treadmill Checker Islands sit +0.16m cleanly above the blue hub
  const onLeftIsland = x >= -19.5 && x <= -4.5 && z >= 2.2 && z <= 16.8;
  const onRightIsland = x >= 4.5 && x <= 19.5 && z >= 2.2 && z <= 16.8;
  if (onLeftIsland || onRightIsland) {
    return 0.16;
  }
  // Red carpet strips sit +0.08m above blue hub
  const onLeftCarpet = x >= -27 && x <= -22 && z >= -14.5 && z <= 1;
  const onRightCarpet = x >= 22 && x <= 27 && z >= -9 && z <= 2;
  const onPartnerCarpet = x >= 18.5 && x <= 28 && z >= -20 && z <= -15;
  if (onLeftCarpet || onRightCarpet || onPartnerCarpet) {
    return 0.08;
  }
  // Blue Sprint Highway rises smoothly +0.06m
  if (z <= -24 && Math.abs(x) <= 7.5) {
    return 0.06;
  }
  return 0;
}

export function calculateTrainingGain(
  baseMphPerSecond: number,
  shoeMultiplier: number,
  petBonusMultiplier: number,
  dt: number
): number {
  if (!Number.isFinite(baseMphPerSecond) || !Number.isFinite(dt) || dt <= 0) {
    return 0;
  }
  return baseMphPerSecond * Math.max(1, shoeMultiplier) * Math.max(1, petBonusMultiplier) * dt;
}

export function calculateWorldMoveSpeed(mph: number): number {
  const safeMph = Math.max(1, Number.isFinite(mph) ? mph : 1);
  return Math.min(650, 32 + Math.pow(safeMph, 0.72) * 3.2);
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
        sublabel: `x${shoe.multiplier} Speed Gain`,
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
        sublabel: `x${partner.bonusMultiplier} Partner Boost`,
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

  const raceGateDist = Math.abs(z - ARENA_CONSTANTS.raceStartZ);
  if (Math.abs(x) <= 7.5 && raceGateDist < 4.2 && raceGateDist < bestDist) {
    best = {
      type: 'race-start',
      id: 'blue-highway',
      label: 'Start Blue Highway Sprint',
      sublabel: 'Cross Checkered Arch for up to +7 Wins',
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
