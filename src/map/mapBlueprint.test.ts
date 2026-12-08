import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARENA_CONSTANTS,
  GAMEPASS_CATALOG,
  PARTNER_STATIONS,
  SHOE_UPGRADES,
  TRACK_MILESTONES,
  TREADMILL_STATIONS,
  calculateRampedRaceSpeed,
  calculateTrainingGain,
  calculateWorldMoveSpeed,
  clampPlayerToPlayableBounds,
  findNearestInteractiveZone,
  getGroundHeightAt,
  validateBlueprintLayout,
} from './mapBlueprint';
import { auditLuauBundle, generateRobloxLuauBundle } from '../roblox/luauGenerator';

test('map blueprint layout invariants pass with zero overlapping or ungrounded stations', () => {
  const result = validateBlueprintLayout();
  assert.equal(result.valid, true, `Layout errors: ${result.errors.join('; ')}`);
  assert.equal(TREADMILL_STATIONS.length, 12);
  assert.equal(TREADMILL_STATIONS[0].requiredMph, 0);
  assert.ok(Math.abs(ARENA_CONSTANTS.raceFinishZ - ARENA_CONSTANTS.raceStartZ) >= 26000);
  assert.equal(ARENA_CONSTANTS.defaultMaxEquippedPets, 3);
  assert.equal(ARENA_CONSTANTS.defaultMaxPetStorage, 50);
  assert.equal(SHOE_UPGRADES.length, 4);
  assert.equal(PARTNER_STATIONS.length, 3);
  assert.ok(GAMEPASS_CATALOG.length >= 8);
  assert.ok(TRACK_MILESTONES.length >= 10);
  for (let i = 1; i < TRACK_MILESTONES.length; i++) {
    assert.ok(TRACK_MILESTONES[i].winReward > TRACK_MILESTONES[i - 1].winReward);
    assert.ok(TRACK_MILESTONES[i].z < TRACK_MILESTONES[i - 1].z);
  }
});

test('spawn position is grounded and clear of obstacles', () => {
  const { x, y, z } = ARENA_CONSTANTS.spawnPosition;
  assert.equal(y, 0);
  assert.equal(getGroundHeightAt(x, z), 0);
  const clamped = clampPlayerToPlayableBounds(x, z);
  assert.equal(clamped.x, x);
  assert.equal(clamped.z, z);
});

test('treadmill islands, red carpets, and blue highway have distinct non-Z-fighting elevations', () => {
  assert.equal(getGroundHeightAt(0, 0), 0);
  assert.equal(getGroundHeightAt(-12, 8), 0.16);
  assert.equal(getGroundHeightAt(12, 8), 0.16);
  assert.equal(getGroundHeightAt(-24.5, -6), 0.08);
  assert.equal(getGroundHeightAt(0, -80), 0.06);
});

test('training gain and movement speed scale monotonically with tiers', () => {
  const starterGain = calculateTrainingGain(TREADMILL_STATIONS[0].mphPerSecond, 1, 1, 1);
  const apexGain = calculateTrainingGain(
    TREADMILL_STATIONS[11].mphPerSecond,
    SHOE_UPGRADES[SHOE_UPGRADES.length - 1].multiplier,
    1.5,
    1
  );
  assert.ok(ARENA_CONSTANTS.trackLengthStuds >= 26000);
  assert.ok(apexGain > starterGain * 100);
  assert.ok(calculateWorldMoveSpeed(200, true) > calculateWorldMoveSpeed(12, true));
  assert.equal(calculateWorldMoveSpeed(12, false), ARENA_CONSTANTS.normalWalkSpeed);
  assert.equal(calculateWorldMoveSpeed(5000, false), ARENA_CONSTANTS.normalWalkSpeed);
  assert.equal(calculateRampedRaceSpeed(5000, false, 1), ARENA_CONSTANTS.normalWalkSpeed);
  assert.equal(calculateRampedRaceSpeed(500, true, 0), ARENA_CONSTANTS.normalWalkSpeed);
  const midSpeed = calculateRampedRaceSpeed(500, true, 0.5);
  const fullSpeed = calculateRampedRaceSpeed(500, true, 1);
  assert.ok(midSpeed > ARENA_CONSTANTS.normalWalkSpeed && midSpeed < fullSpeed);
  assert.equal(fullSpeed, calculateWorldMoveSpeed(500, true));
  assert.equal(calculateTrainingGain(10, 1, 1, -1), 0);
});

test('nearest interactive zone detects treadmills, shoes, partners, and race start gate', () => {
  const nearTm = findNearestInteractiveZone(-7, 6, 12, 'shoe-starter', ['shoe-starter'], 0);
  assert.equal(nearTm?.type, 'treadmill');
  assert.equal(nearTm?.id, 'tm-emerald');

  const nearGate = findNearestInteractiveZone(0, ARENA_CONSTANTS.raceStartZ, 50, 'shoe-starter', ['shoe-starter'], 0);
  assert.equal(nearGate?.type, 'race-start');
  assert.equal(nearGate?.id, 'blue-highway');
});

test('generated Roblox Luau bundle passes all EL4CTEO/roblox-skills audit checks', () => {
  const bundle = generateRobloxLuauBundle();
  assert.equal(bundle.length, 4);
  const audit = auditLuauBundle(bundle);
  for (const check of audit) {
    assert.equal(check.passed, true, `Luau audit failed: ${check.label}`);
  }
});
