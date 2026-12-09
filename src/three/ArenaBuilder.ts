import * as THREE from 'three';
import {
  ARENA_CONSTANTS,
  EGG_STATIONS,
  PARTNER_STATIONS,
  PetRarity,
  SHOE_UPGRADES,
  TRACK_MILESTONES,
  TREADMILL_STATIONS,
  WORLD_PORTALS,
} from '../map/mapBlueprint';
import { ProceduralTextureSet } from './proceduralTextures';

export interface RunnerRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftShoeAccent: THREE.MeshStandardMaterial;
  rightShoeAccent: THREE.MeshStandardMaterial;
  petOrb: THREE.Group;
  partnerClone: THREE.Group;
  contactShadow: THREE.Mesh;
}

export interface PetVisualSpec {
  rarity: PetRarity;
  bodyColor: string;
  crestColor: string;
  variant: 'normal' | 'golden' | 'rainbow';
}

export interface CustomPetRig {
  root: THREE.Group;
  visualRoot: THREE.Group;
  leftWing?: THREE.Group;
  rightWing?: THREE.Group;
  haloRing?: THREE.Mesh;
  floatingCrown?: THREE.Group;
  orbitalRing?: THREE.Group;
  tail?: THREE.Group;
  rainbowMaterials: THREE.MeshStandardMaterial[];
}

export interface AnimatedArenaHandles {
  treadmillBelts: Array<{ id: string; material: THREE.MeshStandardMaterial; tierSpeed: number }>;
  shoeDisplays: Array<{ id: string; group: THREE.Group; baseY: number }>;
  eggDisplays: Array<{ id: string; group: THREE.Group; baseY: number }>;
  partnerDisplays: Array<{ id: string; group: THREE.Group; baseY: number }>;
  portalVortexes: THREE.Mesh[];
  clouds: THREE.Group[];
  gears: THREE.Group[];
  finishBanner: THREE.Mesh;
}

function createCompositeShoeMesh(primaryColor: string, accentMat?: THREE.MeshStandardMaterial): THREE.Group {
  const shoeGroup = new THREE.Group();
  const upperMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    roughness: 0.35,
    metalness: 0.25,
  });
  const soleMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    roughness: 0.65,
    metalness: 0.05,
  });
  const glowMat =
    accentMat ||
    new THREE.MeshStandardMaterial({
      color: primaryColor,
      emissive: primaryColor,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.6,
    });

  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.72), soleMat);
  sole.position.set(0, 0.06, 0);
  sole.castShadow = true;
  shoeGroup.add(sole);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.74), glowMat);
  stripe.position.set(0, 0.14, 0);
  shoeGroup.add(stripe);

  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.62), upperMat);
  upper.position.set(0, 0.27, 0.02);
  upper.castShadow = true;
  shoeGroup.add(upper);

  const toe = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.18, 12), upperMat);
  toe.rotation.x = Math.PI / 2;
  toe.position.set(0, 0.22, -0.26);
  shoeGroup.add(toe);

  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.14), glowMat);
  spoiler.position.set(0, 0.32, 0.32);
  spoiler.rotation.x = 0.35;
  shoeGroup.add(spoiler);

  return shoeGroup;
}

function createMiniAvatar(shirtHex: string, visorHex: string): THREE.Group {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: '#fde68a', roughness: 0.6 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.4 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.7 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: visorHex,
    emissive: visorHex,
    emissiveIntensity: 0.65,
  });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.75, 0.4), shirtMat);
  torso.position.y = 1.05;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.54, 0.56), skinMat);
  head.position.y = 1.72;
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.18), visorMat);
  visor.position.set(0, 1.74, -0.24);
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.65, 0.32), pantsMat);
  legL.position.set(-0.18, 0.35, 0);
  const legR = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.65, 0.32), pantsMat);
  legR.position.set(0.18, 0.35, 0);
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 0.26), shirtMat);
  armL.position.set(-0.5, 1.05, 0);
  const armR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 0.26), shirtMat);
  armR.position.set(0.5, 1.05, 0);

  g.add(torso, head, visor, legL, legR, armL, armR);
  return g;
}

function addCartoonEyes(
  parent: THREE.Group,
  frontZ: number,
  eyeY: number,
  spreadX: number,
  glowHex?: string
): void {
  const scleraMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.2 });
  const pupilMat = glowHex
    ? new THREE.MeshStandardMaterial({
        color: glowHex,
        emissive: glowHex,
        emissiveIntensity: 1.15,
        roughness: 0.15,
      })
    : new THREE.MeshStandardMaterial({ color: '#090e1a', roughness: 0.2 });
  const shineMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#ffffff',
    emissiveIntensity: 0.5,
  });

  for (const side of [-1, 1]) {
    const sclera = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.19, 0.05), scleraMat);
    sclera.position.set(side * spreadX, eyeY, frontZ);
    const pupil = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.06), pupilMat);
    pupil.position.set(side * spreadX * 0.96, eyeY - 0.01, frontZ - 0.012);
    const shine = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.065), shineMat);
    shine.position.set(side * spreadX - 0.025, eyeY + 0.035, frontZ - 0.015);
    parent.add(sclera, pupil, shine);
  }
}

export function createCustomPetMesh(
  spec: PetVisualSpec,
  contactShadowTex?: THREE.CanvasTexture
): CustomPetRig {
  const root = new THREE.Group();
  const visualRoot = new THREE.Group();
  visualRoot.position.y = 0.85;
  root.add(visualRoot);

  if (contactShadowTex) {
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 18),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.025;
    root.add(shadow);
  }

  const isGolden = spec.variant === 'golden';
  const isRainbow = spec.variant === 'rainbow';
  const rainbowMaterials: THREE.MeshStandardMaterial[] = [];

  const bodyMat = new THREE.MeshStandardMaterial({
    color: isGolden ? '#fbbf24' : spec.bodyColor,
    emissive: isGolden ? '#b45309' : isRainbow ? '#ec4899' : '#000000',
    emissiveIntensity: isGolden ? 0.25 : isRainbow ? 0.35 : 0,
    roughness: isGolden || isRainbow ? 0.18 : 0.36,
    metalness: isGolden || isRainbow ? 0.78 : 0.14,
  });

  const crestMat = new THREE.MeshStandardMaterial({
    color: isGolden ? '#fef08a' : spec.crestColor,
    emissive: isGolden ? '#f59e0b' : spec.crestColor,
    emissiveIntensity: spec.rarity === 'Common' ? 0.18 : 0.55,
    roughness: 0.22,
    metalness: isGolden || isRainbow ? 0.72 : 0.32,
  });

  if (isRainbow) {
    rainbowMaterials.push(bodyMat, crestMat);
  }

  const muzzleMat = new THREE.MeshStandardMaterial({
    color: isGolden ? '#fef3c7' : '#f8fafc',
    roughness: 0.5,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.4 });

  const rig: CustomPetRig = {
    root,
    visualRoot,
    rainbowMaterials,
  };

  if (spec.rarity === 'Common') {
    // 1. COMMON: Loyal Cub / Critter Pup with perky ears, snout, and wagging tail
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.78), bodyMat);
    body.castShadow = true;
    visualRoot.add(body);

    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.18), muzzleMat);
    snout.position.set(0, -0.1, -0.42);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.08), darkMat);
    nose.position.set(0, -0.04, -0.5);
    visualRoot.add(snout, nose);
    addCartoonEyes(visualRoot, -0.395, 0.08, 0.18);

    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.16), bodyMat);
      ear.position.set(side * 0.26, 0.46, -0.05);
      ear.rotation.z = side * -0.18;
      ear.castShadow = true;
      const inner = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.04), crestMat);
      inner.position.set(side * 0.26, 0.45, -0.12);
      inner.rotation.z = side * -0.18;
      visualRoot.add(ear, inner);
    }

    const tail = new THREE.Group();
    tail.position.set(0, -0.06, 0.4);
    const tailTip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.34), crestMat);
    tailTip.position.set(0, 0.08, 0.14);
    tailTip.rotation.x = 0.55;
    tail.add(tailTip);
    visualRoot.add(tail);
    rig.tail = tail;
  } else if (spec.rarity === 'Rare') {
    // 2. RARE: Woodland Stag / Spirit with branched antlers & glowing chest crest
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.86), bodyMat);
    body.castShadow = true;
    visualRoot.add(body);

    const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), crestMat);
    chestGem.position.set(0, -0.12, -0.45);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.16), muzzleMat);
    snout.position.set(0, -0.08, -0.46);
    visualRoot.add(chestGem, snout);
    addCartoonEyes(visualRoot, -0.435, 0.1, 0.18, spec.crestColor);

    for (const side of [-1, 1]) {
      // Pointed side ears
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.12), bodyMat);
      ear.position.set(side * 0.42, 0.24, -0.04);
      ear.rotation.z = side * 0.35;
      visualRoot.add(ear);

      // Branched antlers
      const mainStem = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), crestMat);
      mainStem.position.set(side * 0.24, 0.56, -0.02);
      mainStem.rotation.z = side * -0.32;
      const fork = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.07), crestMat);
      fork.position.set(side * 0.36, 0.68, -0.02);
      fork.rotation.z = side * 0.38;
      const tine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.06), crestMat);
      tine.position.set(side * 0.18, 0.72, -0.08);
      tine.rotation.x = -0.35;
      visualRoot.add(mainStem, fork, tine);
    }

    const tail = new THREE.Group();
    tail.position.set(0, 0.04, 0.44);
    const tuft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.18), muzzleMat);
    tail.add(tuft);
    visualRoot.add(tail);
    rig.tail = tail;
  } else if (spec.rarity === 'Epic') {
    // 3. EPIC: Nocturnal Skywing / Bat with articulated flapping wings & tall ears
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.68, 0.78), bodyMat);
    body.castShadow = true;
    visualRoot.add(body);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.1, 0.08), crestMat);
    visor.position.set(0, 0.22, -0.39);
    visualRoot.add(visor);
    addCartoonEyes(visualRoot, -0.395, 0.06, 0.19, spec.crestColor);

    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 4), crestMat);
      ear.position.set(side * 0.24, 0.5, -0.08);
      ear.rotation.z = side * -0.2;
      ear.rotation.y = Math.PI / 4;
      visualRoot.add(ear);

      const wing = new THREE.Group();
      wing.position.set(side * 0.36, 0.08, 0.06);
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.1, 0.08), bodyMat);
      spar.position.set(side * 0.33, 0.12, 0.06);
      spar.rotation.z = side * 0.22;
      const membrane = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.04), crestMat);
      membrane.position.set(side * 0.32, -0.02, 0.08);
      membrane.rotation.z = side * 0.15;
      wing.add(spar, membrane);
      visualRoot.add(wing);
      if (side === -1) rig.leftWing = wing;
      else rig.rightWing = wing;
    }

    const tail = new THREE.Group();
    tail.position.set(0, -0.06, 0.42);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 4), crestMat);
    fin.rotation.x = Math.PI / 2;
    tail.add(fin);
    visualRoot.add(tail);
    rig.tail = tail;
  } else if (spec.rarity === 'Legendary') {
    // 4. LEGENDARY: Sovereign Solar Drake / Crowned Lion with spiked mane & floating 3D crown
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.78, 0.86), bodyMat);
    body.castShadow = true;
    visualRoot.add(body);

    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.2), muzzleMat);
    snout.position.set(0, -0.1, -0.46);
    visualRoot.add(snout);
    addCartoonEyes(visualRoot, -0.435, 0.1, 0.2, '#fde047');

    // Spiked Solar Mane around face
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.32, 4), crestMat);
      spike.position.set(Math.cos(ang) * 0.46, Math.sin(ang) * 0.44, -0.16);
      spike.rotation.z = ang - Math.PI / 2;
      visualRoot.add(spike);
    }

    // Floating 3D Crown
    const crown = new THREE.Group();
    crown.position.set(0, 0.66, 0);
    const crownBandMat = new THREE.MeshStandardMaterial({
      color: '#fbbf24',
      emissive: '#f59e0b',
      emissiveIntensity: 0.45,
      metalness: 0.82,
      roughness: 0.18,
    });
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.22, 0.14, 8), crownBandMat);
    crown.add(band);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const point = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.18, 4), crownBandMat);
      point.position.set(Math.cos(a) * 0.2, 0.14, Math.sin(a) * 0.2);
      crown.add(point);
    }
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), crestMat);
    jewel.position.set(0, 0.04, -0.24);
    crown.add(jewel);
    visualRoot.add(crown);
    rig.floatingCrown = crown;

    const tail = new THREE.Group();
    tail.position.set(0, -0.08, 0.44);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.36), crestMat);
    tip.position.set(0, 0.08, 0.15);
    tip.rotation.x = 0.45;
    tail.add(tip);
    visualRoot.add(tail);
    rig.tail = tail;
  } else if (spec.rarity === 'Mythic') {
    // 5. MYTHIC: Cosmic Astral Entity with triple crystal horns & tilted glowing halo ring
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.78, 0.78), bodyMat);
    body.castShadow = true;
    visualRoot.add(body);

    const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), crestMat);
    starCore.position.set(0, 0.25, -0.42);
    visualRoot.add(starCore);
    addCartoonEyes(visualRoot, -0.395, 0.04, 0.19, spec.crestColor);

    // Triple crystal horns
    for (const side of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.46, 5), crestMat);
      horn.position.set(side * 0.28, 0.56, -0.04);
      horn.rotation.z = side * -0.34;
      horn.rotation.x = -0.18;
      visualRoot.add(horn);
    }
    const centerHorn = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.36, 5), crestMat);
    centerHorn.position.set(0, 0.54, -0.12);
    centerHorn.rotation.x = -0.25;
    visualRoot.add(centerHorn);

    // Tilted Glowing Astral Halo Ring
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.055, 8, 28), crestMat);
    halo.rotation.set(0.55, 0.2, 0.35);
    visualRoot.add(halo);
    rig.haloRing = halo;
  } else if (spec.rarity === 'Exotic') {
    // 6. EXOTIC: Apex Inferno Dragon with swept dragon horns, snout & dual flame wings
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.74, 0.96), bodyMat);
    body.castShadow = true;
    visualRoot.add(body);

    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.28), bodyMat);
    snout.position.set(0, -0.1, -0.56);
    visualRoot.add(snout);
    for (const side of [-1, 1]) {
      const ember = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.06), crestMat);
      ember.position.set(side * 0.12, -0.02, -0.71);
      visualRoot.add(ember);
    }
    addCartoonEyes(visualRoot, -0.485, 0.12, 0.22, '#fde047');

    // Swept-back twin dragon horns & dorsal spikes
    for (const side of [-1, 1]) {
      const hornBase = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.58, 6), crestMat);
      hornBase.position.set(side * 0.26, 0.54, 0.14);
      hornBase.rotation.x = 0.75;
      hornBase.rotation.z = side * -0.25;
      visualRoot.add(hornBase);
    }
    for (let i = 0; i < 3; i++) {
      const spine = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 4), crestMat);
      spine.position.set(0, 0.44, -0.15 + i * 0.24);
      spine.rotation.x = 0.3;
      visualRoot.add(spine);
    }

    // Dual Flame Dragon Wings
    for (const side of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(side * 0.42, 0.14, 0.08);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.12, 0.1), bodyMat);
      arm.position.set(side * 0.38, 0.18, 0.08);
      arm.rotation.z = side * 0.28;
      const flameWeb = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.48, 0.05), crestMat);
      flameWeb.position.set(side * 0.38, 0.02, 0.1);
      flameWeb.rotation.z = side * 0.18;
      const spikeTip = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 4), crestMat);
      spikeTip.position.set(side * 0.78, 0.34, 0.08);
      spikeTip.rotation.z = side * -0.9;
      wing.add(arm, flameWeb, spikeTip);
      visualRoot.add(wing);
      if (side === -1) rig.leftWing = wing;
      else rig.rightWing = wing;
    }

    const tail = new THREE.Group();
    tail.position.set(0, -0.08, 0.5);
    const tailStem = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.42), bodyMat);
    tailStem.position.set(0, 0.04, 0.18);
    const spade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.28, 4), crestMat);
    spade.rotation.x = Math.PI / 2;
    spade.position.set(0, 0.04, 0.42);
    tail.add(tailStem, spade);
    visualRoot.add(tail);
    rig.tail = tail;
  } else {
    // 7. SECRET: Spectral Phantom Core with translucent aura shell, crystal crown & 4 orbiting shards
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.64, 0.64), bodyMat);
    core.castShadow = true;
    const auraMat = new THREE.MeshStandardMaterial({
      color: isGolden ? '#fde047' : spec.crestColor,
      emissive: isGolden ? '#f59e0b' : spec.crestColor,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.28,
      roughness: 0.1,
    });
    if (isRainbow) {
      rainbowMaterials.push(auraMat);
    }
    const auraShell = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.86, 0.86), auraMat);
    visualRoot.add(core, auraShell);
    addCartoonEyes(visualRoot, -0.33, 0.06, 0.16, '#ffffff');

    const crown = new THREE.Group();
    crown.position.set(0, 0.68, 0);
    const crownShard = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), crestMat);
    const crownHalo = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.035, 6, 18), crestMat);
    crownHalo.rotation.x = Math.PI / 2;
    crown.add(crownShard, crownHalo);
    visualRoot.add(crown);
    rig.floatingCrown = crown;

    const orbitalRing = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), crestMat);
      shard.position.set(Math.cos(a) * 0.78, Math.sin(a * 2) * 0.14, Math.sin(a) * 0.78);
      orbitalRing.add(shard);
    }
    visualRoot.add(orbitalRing);
    rig.orbitalRing = orbitalRing;
  }

  return rig;
}

export function createRunnerRig(contactShadowTex: THREE.CanvasTexture): RunnerRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: '#fde68a', roughness: 0.6, metalness: 0.05 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.45, metalness: 0.2 });
  const jerseyMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.5, metalness: 0.1 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.78, metalness: 0.05 });
  const visorMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 0.55,
    roughness: 0.15,
    metalness: 0.85,
  });
  const hairMat = new THREE.MeshStandardMaterial({ color: '#7c2d12', roughness: 0.65, metalness: 0.08 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.08, 0.54), jacketMat);
  torso.position.set(0, 1.55, 0);
  torso.castShadow = true;
  bodyPivot.add(torso);

  const chestCore = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.57), jerseyMat);
  chestCore.position.set(0, 1.55, 0);
  bodyPivot.add(chestCore);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.76), skinMat);
  head.position.set(0, 2.52, 0);
  head.castShadow = true;
  bodyPivot.add(head);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.2, 0.22), visorMat);
  visor.position.set(0, 2.54, -0.34);
  bodyPivot.add(visor);

  const hairCrown = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.22, 0.84), hairMat);
  hairCrown.position.set(0, 2.9, 0.04);
  hairCrown.castShadow = true;
  bodyPivot.add(hairCrown);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.68, 2.02, 0);
  const lArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.96, 0.38), jacketMat);
  lArmMesh.position.set(0, -0.44, 0);
  lArmMesh.castShadow = true;
  const lHand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), skinMat);
  lHand.position.set(0, -0.96, 0);
  leftArm.add(lArmMesh, lHand);
  bodyPivot.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.68, 2.02, 0);
  const rArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.96, 0.38), jacketMat);
  rArmMesh.position.set(0, -0.44, 0);
  rArmMesh.castShadow = true;
  const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.32), skinMat);
  rHand.position.set(0, -0.96, 0);
  rightArm.add(rArmMesh, rHand);
  bodyPivot.add(rightArm);

  const leftShoeAccent = new THREE.MeshStandardMaterial({
    color: '#0ea5e9',
    emissive: '#38bdf8',
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.6,
  });
  const rightShoeAccent = leftShoeAccent.clone();

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.26, 1.0, 0);
  const lLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.44), pantsMat);
  lLegMesh.position.set(0, -0.36, 0);
  lLegMesh.castShadow = true;
  const lShoe = createCompositeShoeMesh('#0ea5e9', leftShoeAccent);
  lShoe.position.set(0, -1.0, -0.06);
  leftLeg.add(lLegMesh, lShoe);
  bodyPivot.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.26, 1.0, 0);
  const rLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.44), pantsMat);
  rLegMesh.position.set(0, -0.36, 0);
  rLegMesh.castShadow = true;
  const rShoe = createCompositeShoeMesh('#0ea5e9', rightShoeAccent);
  rShoe.position.set(0, -1.0, -0.06);
  rightLeg.add(rLegMesh, rShoe);
  bodyPivot.add(rightLeg);

  // Companion Pet Orb
  const petOrb = new THREE.Group();
  petOrb.visible = false;
  const petCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.62, 0.62),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.3, metalness: 0.3 })
  );
  const petRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.52, 0.06, 8, 24),
    new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#f59e0b', emissiveIntensity: 0.8 })
  );
  petRing.rotation.x = Math.PI / 2;
  petOrb.add(petCore, petRing);
  petOrb.position.set(1.35, 2.3, 0.8);
  root.add(petOrb);

  // Recruited Partner Follower
  const partnerClone = createMiniAvatar('#0284c7', '#facc15');
  partnerClone.visible = false;
  partnerClone.position.set(-1.7, 0, 0.7);
  root.add(partnerClone);

  const contactShadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 24),
    new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.025;
  root.add(contactShadow);

  return {
    root,
    bodyPivot,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    leftShoeAccent,
    rightShoeAccent,
    petOrb,
    partnerClone,
    contactShadow,
  };
}

function createBoldBlockSign(
  text: string,
  fillColor: string,
  outlineColor: string,
  pos: [number, number, number],
  rotY: number,
  width = 8.4,
  tiltX = 0
): THREE.Group {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 2048, 384);

  let fontSize = 216;
  ctx.font = `900 ${fontSize}px "Plus Jakarta Sans", "Arial Black", system-ui, sans-serif`;
  while (fontSize > 88 && ctx.measureText(text).width > 1740) {
    fontSize -= 10;
    ctx.font = `900 ${fontSize}px "Plus Jakarta Sans", "Arial Black", system-ui, sans-serif`;
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  ctx.lineWidth = Math.max(18, Math.round(fontSize * 0.14));
  ctx.strokeStyle = outlineColor;
  ctx.strokeText(text, 1024, 196);
  ctx.fillStyle = fillColor;
  ctx.fillText(text, 1024, 196);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;

  const group = new THREE.Group();
  group.position.set(pos[0], pos[1], pos[2]);
  group.rotation.y = rotY;

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, width * (384 / 2048)),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.04,
      toneMapped: false,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  mesh.position.y = 3.8;
  mesh.rotation.x = tiltX;
  group.add(mesh);
  return group;
}

export function buildUpgradedSpeedArena(
  scene: THREE.Scene,
  textures: ProceduralTextureSet
): AnimatedArenaHandles {
  const handles: AnimatedArenaHandles = {
    treadmillBelts: [],
    shoeDisplays: [],
    eggDisplays: [],
    partnerDisplays: [],
    portalVortexes: [],
    clouds: [],
    gears: [],
    finishBanner: new THREE.Mesh(),
  };

  const arenaGroup = new THREE.Group();
  scene.add(arenaGroup);

  // =========================================================================
  // 1. TURQUOISE OCEAN + NICE LUSH GREEN GRASS PENINSULA + SLATE CLIFFS
  // =========================================================================
  const oceanMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4200, 32000),
    new THREE.MeshStandardMaterial({
      color: '#22d3ee',
      roughness: 0.24,
      metalness: 0.08,
    })
  );
  oceanMesh.rotation.x = -Math.PI / 2;
  oceanMesh.position.set(0, -1.8, -13500);
  oceanMesh.receiveShadow = true;
  arenaGroup.add(oceanMesh);

  const grassMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: textures.grassAlbedo,
    roughness: 0.9,
    metalness: 0.0,
  });
  const grassSideMat = new THREE.MeshStandardMaterial({ color: '#0f3f22', roughness: 0.92 });
  const grassBermMat = new THREE.MeshStandardMaterial({ color: '#14532d', roughness: 0.9 });

  // Hub Green Grass Collar wrapping the blue plaza (wider + darker emerald turf)
  const hubGrass = new THREE.Mesh(new THREE.BoxGeometry(128, 1.5, 84), [
    grassSideMat,
    grassSideMat,
    grassMat,
    grassSideMat,
    grassSideMat,
    grassSideMat,
  ]);
  hubGrass.position.set(0, -0.82, 4);
  hubGrass.receiveShadow = true;
  arenaGroup.add(hubGrass);

  // Wide Tapered Dark-Green Grass Peninsula (-24 -> -204) + 56-unit wide grassy valley corridor (-26100)
  const peninsulaShape = new THREE.Shape();
  peninsulaShape.moveTo(-58, 0);
  peninsulaShape.lineTo(58, 0);
  peninsulaShape.lineTo(28, 180);
  peninsulaShape.lineTo(-28, 180);
  peninsulaShape.closePath();

  const peninsulaGeo = new THREE.ExtrudeGeometry(peninsulaShape, {
    depth: 1.5,
    bevelEnabled: false,
  });
  peninsulaGeo.rotateX(-Math.PI / 2);
  const peninsulaMesh = new THREE.Mesh(peninsulaGeo, grassMat);
  peninsulaMesh.position.set(0, -1.56, -24);
  peninsulaMesh.receiveShadow = true;
  arenaGroup.add(peninsulaMesh);

  const longGrassCorridor = new THREE.Mesh(new THREE.BoxGeometry(56, 1.5, 25950), [
    grassSideMat,
    grassSideMat,
    grassMat,
    grassSideMat,
    grassSideMat,
    grassSideMat,
  ]);
  longGrassCorridor.position.set(0, -0.81, -13160);
  longGrassCorridor.receiveShadow = true;
  arenaGroup.add(longGrassCorridor);

  // Smoothly Sloped Outer Grassy Valley Berms & Darker Inner Lawn Borders along both sides of the 26,000-stud track
  for (const side of [-1, 1]) {
    const bermRamp = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.35, 36), grassBermMat);
    bermRamp.position.set(side * 24.5, -0.22, -214);
    bermRamp.rotation.x = 0.032;
    bermRamp.receiveShadow = true;
    arenaGroup.add(bermRamp);

    const outerBerm = new THREE.Mesh(new THREE.BoxGeometry(9.5, 1.35, 25920), grassBermMat);
    outerBerm.position.set(side * 24.5, 0.32, -13180);
    outerBerm.receiveShadow = true;
    arenaGroup.add(outerBerm);

    const softShoulder = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 25950), grassSideMat);
    softShoulder.position.set(side * 8.65, -0.02, -13160);
    softShoulder.receiveShadow = true;
    arenaGroup.add(softShoulder);
  }

  // Sculpted Darker Green Grass Hills on Outer Left & Right Banks
  const hillMat = new THREE.MeshStandardMaterial({ color: '#14532d', roughness: 0.9 });
  const hillCoords: Array<[number, number, number, number, number]> = [
    [-49, 12, 18, 4.4, 24],
    [-48, -14, 17, 5.4, 22],
    [-42, -38, 14, 3.8, 18],
    [49, 10, 18, 4.2, 24],
    [48, -15, 17, 5.6, 22],
    [42, -38, 14, 3.8, 18],
  ];
  for (const [hx, hz, sx, sy, sz] of hillCoords) {
    const hill = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), hillMat);
    hill.position.set(hx, sy * 0.5 - 0.15, hz);
    hill.receiveShadow = true;
    arenaGroup.add(hill);
  }

  // Faceted Low-Poly Blue-Slate Cliff Mountains flanking the horizon
  const cliffMat = new THREE.MeshStandardMaterial({ color: '#5b7299', roughness: 0.88, flatShading: true });
  const cliffDarkMat = new THREE.MeshStandardMaterial({ color: '#465a7d', roughness: 0.9, flatShading: true });
  const mountainSpecs: Array<[number, number, number, number, number]> = [
    [-64, 4, 15, 36, 0.2],
    [-62, -26, 18, 46, 0.8],
    [-54, -56, 13, 30, 1.4],
    [-74, -46, 20, 40, 2.0],
    [64, 6, 16, 38, 0.5],
    [62, -28, 18, 48, 1.1],
    [54, -58, 13, 32, 1.7],
    [74, -46, 20, 42, 2.4],
  ];
  for (let i = 0; i < mountainSpecs.length; i++) {
    const [mx, mz, rad, h, rot] = mountainSpecs[i];
    const mt = new THREE.Mesh(
      new THREE.CylinderGeometry(rad * 0.35, rad, h, 6),
      i % 2 === 0 ? cliffMat : cliffDarkMat
    );
    mt.position.set(mx, h * 0.45 - 2, mz);
    mt.rotation.y = rot;
    mt.castShadow = true;
    mt.receiveShadow = true;
    arenaGroup.add(mt);
  }

  // Lush Darker Forest Pine Trees (InstancedMesh spanning wider grass banks along all 26,000 studs)
  const treeCoords: Array<[number, number]> = [
    [-46, 18], [-48, 2], [-46, -14], [-44, -32], [-38, -54], [-32, -82], [-27, -118], [-22, -164],
    [46, 18], [48, 0], [46, -16], [44, -34], [38, -54], [32, -82], [27, -118], [22, -164],
    [-38, 36], [-18, 38], [18, 38], [38, 36],
  ];
  for (let z = -220, step = 0; z >= -26030; z -= 210, step++) {
    const nearX = step % 2 === 0 ? 15.2 : 17.5;
    const farX = step % 2 === 0 ? 23.2 : 21.8;
    treeCoords.push([-nearX, z], [nearX, z], [-farX, z - 95], [farX, z - 95]);
  }
  const trunkGeo = new THREE.CylinderGeometry(0.42, 0.58, 2.8, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6b3410', roughness: 0.9 });
  const canopyGeo = new THREE.ConeGeometry(2.5, 4.6, 7);
  const canopyMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85 });

  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
  const canopyLower = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCoords.length);
  const canopyUpper = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCoords.length);
  const dummy = new THREE.Object3D();
  const leafPalette = ['#0f3f22', '#14532d', '#166534'];
  const leafColor = new THREE.Color();

  treeCoords.forEach(([tx, tz], idx) => {
    const sc = 0.85 + ((idx * 29) % 100) / 280;
    const hubLift = Math.abs(tx) > 40 && tz > -45 && tz < 22 ? 3.4 : 0;
    const bermLift = tz <= -230 && Math.abs(tx) >= 20 ? 0.95 : 0;
    const baseLift = Math.max(hubLift, bermLift);
    dummy.position.set(tx, baseLift + 1.3 * sc, tz);
    dummy.rotation.set(0, idx * 0.8, 0);
    dummy.scale.setScalar(sc);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(tx, baseLift + 3.9 * sc, tz);
    dummy.updateMatrix();
    canopyLower.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(tx, baseLift + 5.8 * sc, tz);
    dummy.scale.setScalar(sc * 0.74);
    dummy.updateMatrix();
    canopyUpper.setMatrixAt(idx, dummy.matrix);

    leafColor.set(leafPalette[idx % leafPalette.length]);
    canopyLower.setColorAt(idx, leafColor);
    canopyUpper.setColorAt(idx, leafColor);
  });
  trunkInst.computeBoundingSphere();
  canopyLower.computeBoundingSphere();
  canopyUpper.computeBoundingSphere();
  arenaGroup.add(trunkInst, canopyLower, canopyUpper);

  // Stylized Darker Green Bushes & Roadside Rocks lining the grassy shoulders
  const bushCoords: Array<[number, number]> = [];
  const rockCoords: Array<[number, number]> = [];
  for (let z = -190, bIdx = 0; z >= -26030; z -= 140, bIdx++) {
    const bx = 10.6 + (bIdx % 3) * 1.4;
    bushCoords.push([-bx, z], [bx, z - 45]);
    if (bIdx % 2 === 0) {
      rockCoords.push([-(12.2 + (bIdx % 4)), z - 70], [12.2 + (bIdx % 4), z - 20]);
    }
  }
  const bushGeo = new THREE.DodecahedronGeometry(1.15, 1);
  const bushMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, flatShading: true });
  const bushInst = new THREE.InstancedMesh(bushGeo, bushMat, bushCoords.length);
  bushCoords.forEach(([bx, bz], idx) => {
    const sc = 0.75 + (idx % 4) * 0.18;
    dummy.position.set(bx, 0.5 * sc, bz);
    dummy.rotation.set(0, idx * 1.1, 0);
    dummy.scale.set(sc * 1.25, sc * 0.85, sc * 1.15);
    dummy.updateMatrix();
    bushInst.setMatrixAt(idx, dummy.matrix);
    leafColor.set(leafPalette[idx % leafPalette.length]);
    bushInst.setColorAt(idx, leafColor);
  });
  bushInst.computeBoundingSphere();
  arenaGroup.add(bushInst);

  const rockGeo = new THREE.DodecahedronGeometry(0.85, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.9, flatShading: true });
  const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockCoords.length);
  rockCoords.forEach(([rx, rz], idx) => {
    const sc = 0.7 + (idx % 3) * 0.25;
    dummy.position.set(rx, 0.3 * sc, rz);
    dummy.rotation.set(idx * 0.4, idx * 0.9, 0);
    dummy.scale.set(sc * 1.2, sc * 0.75, sc);
    dummy.updateMatrix();
    rockInst.setMatrixAt(idx, dummy.matrix);
  });
  rockInst.computeBoundingSphere();
  arenaGroup.add(rockInst);

  // Puffy White 3D Stylized Sky Clouds
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0.0 });
  const cloudCenters: Array<[number, number, number, number]> = [
    [48, 34, -36, 1.4],
    [-46, 36, -68, 1.3],
    [32, 38, -118, 1.5],
    [-34, 34, -148, 1.2],
  ];
  for (const [cx, cy, cz, cs] of cloudCenters) {
    const cg = new THREE.Group();
    cg.position.set(cx, cy, cz);
    cg.scale.setScalar(cs);
    const puffs: Array<[number, number, number, number]> = [
      [0, 0, 0, 3.6],
      [-3.1, -0.5, 0.4, 2.7],
      [3.1, -0.4, -0.3, 2.8],
      [-1.4, 1.2, -0.4, 2.5],
      [1.6, 1.1, 0.4, 2.4],
    ];
    for (const [px, py, pz, r] of puffs) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), cloudMat);
      m.position.set(px, py, pz);
      cg.add(m);
    }
    arenaGroup.add(cg);
    handles.clouds.push(cg);
  }

  // Decorative Industrial Gears & Pipes along outer perimeter (inspired by screenshot skyline)
  const gearSteelMat = new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.45, metalness: 0.6 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: '#7890b2', roughness: 0.35, metalness: 0.5 });
  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: '#67e8f9',
    emissive: '#22d3ee',
    emissiveIntensity: 1.4,
  });

  for (const side of [-1, 1]) {
    // Decorative Gear Wheel overlooking the grass slope
    const gearGroup = new THREE.Group();
    gearGroup.position.set(side * 25, 3.8, -42);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.48, 8, 18), gearSteelMat);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.7, 12), gearSteelMat);
    hub.rotation.x = Math.PI / 2;
    gearGroup.add(rim, hub);
    for (let t = 0; t < 8; t++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.1, 0.6), gearSteelMat);
      const ang = (t / 8) * Math.PI * 2;
      tooth.position.set(Math.cos(ang) * 3.7, Math.sin(ang) * 3.7, 0);
      tooth.rotation.z = ang + Math.PI / 2;
      gearGroup.add(tooth);
    }
    arenaGroup.add(gearGroup);
    handles.gears.push(gearGroup);

    // Outer Pipe Clusters + Glowing Cyan Lamp Posts
    for (const lz of [-20, -4, 14]) {
      const post = new THREE.Group();
      post.position.set(side * 33.4, 0, lz);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 5.2, 10), gearSteelMat);
      pole.position.y = 2.6;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 10), lampGlowMat);
      bulb.position.y = 5.4;
      post.add(pole, bulb);
      arenaGroup.add(post);
    }

    // Pipe Arch on cliffside
    const pipeRun = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 14, 10), pipeMat);
    pipeRun.rotation.x = Math.PI / 2;
    pipeRun.position.set(side * 35.5, 1.6, -12);
    arenaGroup.add(pipeRun);
  }

  // =========================================================================
  // 2. ROYAL-BLUE HUB PLAZA + GOLD/YELLOW PERIMETER FENCE WALLS
  // =========================================================================
  const plazaFloor = new THREE.Mesh(
    new THREE.BoxGeometry(64, 0.5, 52),
    new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: textures.blueHubAlbedo,
      roughness: 0.48,
      metalness: 0.08,
    })
  );
  plazaFloor.position.set(0, -0.25, 2);
  plazaFloor.receiveShadow = true;
  arenaGroup.add(plazaFloor);

  const goldWallMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.35, metalness: 0.25 });
  const fenceSlatsMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.4, metalness: 0.5 });

  const buildFenceSegment = (cx: number, cz: number, length: number, vertical: boolean) => {
    const seg = new THREE.Group();
    seg.position.set(cx, 0, cz);
    if (vertical) seg.rotation.y = Math.PI / 2;

    const curb = new THREE.Mesh(new THREE.BoxGeometry(length, 0.75, 0.65), goldWallMat);
    curb.position.y = 0.375;
    curb.castShadow = true;
    curb.receiveShadow = true;

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(length, 0.18, 0.22), goldWallMat);
    topRail.position.y = 2.05;

    const meshBody = new THREE.Mesh(new THREE.BoxGeometry(length - 0.4, 1.25, 0.1), fenceSlatsMat);
    meshBody.position.y = 1.35;
    seg.add(curb, topRail, meshBody);

    const postCount = Math.max(2, Math.floor(length / 6) + 1);
    for (let i = 0; i < postCount; i++) {
      const px = -length / 2 + (i / (postCount - 1)) * length;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.2, 0.32), goldWallMat);
      post.position.set(px, 1.1, 0);
      post.castShadow = true;
      seg.add(post);
    }
    arenaGroup.add(seg);
  };

  buildFenceSegment(-32, 2, 52, true); // West Wall
  buildFenceSegment(32, 2, 52, true);  // East Wall
  buildFenceSegment(0, 28, 64, false); // South Wall
  buildFenceSegment(-19.8, -24, 24.4, false); // North-Left Wall (stops cleanly at Blue Highway edge)
  buildFenceSegment(19.8, -24, 24.4, false);  // North-Right Wall

  // Subtle Spawn Pad
  const spawnRing = new THREE.Mesh(
    new THREE.RingGeometry(1.9, 2.35, 32),
    new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide })
  );
  spawnRing.rotation.x = -Math.PI / 2;
  spawnRing.position.set(ARENA_CONSTANTS.spawnPosition.x, 0.025, ARENA_CONSTANTS.spawnPosition.z);
  arenaGroup.add(spawnRing);

  // Two Yellow Direction Chevrons pointing from Hub into the Blue Highway Start Gate
  const chevronMat = new THREE.MeshBasicMaterial({ color: '#facc15' });
  for (const cz of [-19.5, -21.2]) {
    const leftWing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 0.36), chevronMat);
    leftWing.position.set(-0.55, 0.025, cz);
    leftWing.rotation.y = Math.PI / 5;
    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 0.36), chevronMat);
    rightWing.position.set(0.55, 0.025, cz);
    rightWing.rotation.y = -Math.PI / 5;
    arenaGroup.add(leftWing, rightWing);
  }

  // =========================================================================
  // 3. DUAL SYMMETRIC CHECKER TREADMILL ISLANDS (12 GLOWING TREADMILLS)
  // =========================================================================
  const checkerMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: textures.checkerIslandAlbedo,
    roughness: 0.36,
    metalness: 0.05,
  });

  for (const ix of [-12, 12]) {
    const islandGroup = new THREE.Group();
    islandGroup.position.set(ix, 0, 9.5);

    const goldBorder = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.14, 15.2), goldWallMat);
    goldBorder.position.y = 0.07;
    goldBorder.receiveShadow = true;

    const topDeck = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.16, 14.4), checkerMat);
    topDeck.position.y = 0.09;
    topDeck.receiveShadow = true;

    islandGroup.add(goldBorder, topDeck);
    arenaGroup.add(islandGroup);
  }

  const darkFrameMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.38, metalness: 0.65 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.22, metalness: 0.85 });

  for (const tm of TREADMILL_STATIONS) {
    const tmGroup = new THREE.Group();
    tmGroup.position.set(tm.position.x, 0.16, tm.position.z);

    const accentGlowMat = new THREE.MeshStandardMaterial({
      color: tm.accentColor,
      emissive: tm.accentColor,
      emissiveIntensity: 0.95,
      roughness: 0.2,
    });

    // Neon-rimmed base chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(tm.size.x, tm.size.y, tm.size.z), accentGlowMat);
    chassis.position.y = tm.size.y / 2;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    tmGroup.add(chassis);

    // Rolling chevron running belt
    const beltTex = textures.beltAlbedo.clone();
    beltTex.needsUpdate = true;
    const beltMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: beltTex,
      roughness: 0.72,
    });
    const beltMesh = new THREE.Mesh(new THREE.BoxGeometry(tm.size.x * 0.76, 0.07, tm.size.z * 0.88), beltMat);
    beltMesh.position.y = tm.size.y + 0.035;
    tmGroup.add(beltMesh);
    handles.treadmillBelts.push({ id: tm.id, material: beltMat, tierSpeed: 1 + tm.tier * 0.55 });

    // Glowing overhead light arch + side posts (gives each treadmill the bright aura from screenshot)
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.55, 0.16), chromeMat);
      post.position.set(side * (tm.size.x * 0.44), 1.0, -tm.size.z * 0.36);
      tmGroup.add(post);
    }
    const archBar = new THREE.Mesh(new THREE.BoxGeometry(tm.size.x * 0.96, 0.32, 0.34), darkFrameMat);
    archBar.position.set(0, 1.82, -tm.size.z * 0.36);
    const archGlow = new THREE.Mesh(new THREE.BoxGeometry(tm.size.x * 0.86, 0.22, 0.38), accentGlowMat);
    archGlow.position.set(0, 1.82, -tm.size.z * 0.36);
    tmGroup.add(archBar, archGlow);

    // Highlight the Starter (0 MPH) Treadmill clearly for new players
    if (tm.requiredMph === 0) {
      const starterRing = new THREE.Mesh(
        new THREE.RingGeometry(2.35, 2.7, 28),
        new THREE.MeshBasicMaterial({ color: '#4ade80', side: THREE.DoubleSide })
      );
      starterRing.rotation.x = -Math.PI / 2;
      starterRing.position.y = 0.03;
      tmGroup.add(starterRing);

      const starterSign = createBoldBlockSign('STARTER', '#4ade80', '#052e16', [0, 0.7, 0], 0, 4.4);
      tmGroup.add(starterSign);
    }

    arenaGroup.add(tmGroup);
  }

  // =========================================================================
  // 4. RED-CARPETED SIDE WINGS: SHOES (LEFT), EGGS & PET INDEX (RIGHT), PARTNERS
  // =========================================================================
  const carpetMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.72 });
  const buildRedCarpet = (cx: number, cz: number, w: number, d: number) => {
    const cg = new THREE.Group();
    cg.position.set(cx, 0, cz);
    const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.55, 0.06, d + 0.55), goldWallMat);
    goldTrim.position.y = 0.03;
    const redBody = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), carpetMat);
    redBody.position.y = 0.045;
    redBody.receiveShadow = true;
    cg.add(goldTrim, redBody);
    arenaGroup.add(cg);
  };

  buildRedCarpet(-24.5, -6.0, 4.4, 16.5); // Left OP Shoes carpet (4 shoes)
  buildRedCarpet(24.5, -3.5, 4.4, 10.6);   // Right Pet Eggs carpet
  buildRedCarpet(23.4, -17.5, 10.8, 4.4);  // Back-Right Allies carpet (3 allies)

  // OP Shoe Pedestals + "SHOES" Sign
  const plinthMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.32 });
  for (const shoe of SHOE_UPGRADES) {
    const padGroup = new THREE.Group();
    padGroup.position.set(shoe.position.x, 0.08, shoe.position.z);

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.55, 0.28, 20), plinthMat);
    plinth.position.y = 0.14;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.08, 8, 24),
      new THREE.MeshStandardMaterial({
        color: shoe.primaryColor,
        emissive: shoe.primaryColor,
        emissiveIntensity: 0.9,
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.29;

    const displayPair = new THREE.Group();
    displayPair.position.y = 0.95;
    const lD = createCompositeShoeMesh(shoe.primaryColor);
    lD.position.set(-0.26, 0, 0);
    lD.scale.setScalar(1.2);
    const rD = createCompositeShoeMesh(shoe.primaryColor);
    rD.position.set(0.26, 0, 0);
    rD.scale.setScalar(1.2);
    displayPair.add(lD, rD);

    padGroup.add(plinth, ring, displayPair);
    arenaGroup.add(padGroup);
    handles.shoeDisplays.push({ id: shoe.id, group: displayPair, baseY: 0.95 });
  }
  arenaGroup.add(createBoldBlockSign('SHOES', '#38bdf8', '#0f172a', [-26.2, 0.25, -7], Math.PI / 2, 6.2));

  // Back-Left Velocity Energy Core Portal
  for (const portal of WORLD_PORTALS) {
    const pGroup = new THREE.Group();
    pGroup.position.set(portal.position.x, 0, portal.position.z);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.2, 0.36, 16), darkFrameMat);
    base.position.y = 0.18;
    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.5, 0.14, 10, 28),
      new THREE.MeshStandardMaterial({ color: '#f43f5e', emissive: '#e11d48', emissiveIntensity: 1.0 })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.4;

    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(1.35, 18, 16),
      new THREE.MeshStandardMaterial({
        color: '#fef08a',
        emissive: '#fde047',
        emissiveIntensity: 1.3,
        roughness: 0.15,
      })
    );
    orb.position.y = 2.6;

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.1, 8, 28),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#38bdf8', emissiveIntensity: 1.0 })
    );
    halo.position.y = 2.6;

    pGroup.add(base, glowRing, orb, halo);
    arenaGroup.add(pGroup);
    handles.portalVortexes.push(halo);
  }

  // Right Wing Pet Eggs + Pet Index Booth + "EGGS" Sign
  for (const egg of EGG_STATIONS) {
    const eggZone = new THREE.Group();
    eggZone.position.set(egg.position.x, 0.08, egg.position.z);

    const nest = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.32, 18), darkFrameMat);
    nest.position.y = 0.16;

    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.5, 0.08),
      new THREE.Vector2(0.75, 0.5),
      new THREE.Vector2(0.65, 1.05),
      new THREE.Vector2(0.35, 1.45),
      new THREE.Vector2(0, 1.6),
    ];
    const eggGroup = new THREE.Group();
    eggGroup.position.y = 0.45;
    const shell = new THREE.Mesh(
      new THREE.LatheGeometry(pts, 18),
      new THREE.MeshStandardMaterial({ color: egg.shellColor, roughness: 0.25 })
    );
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.07, 8, 22),
      new THREE.MeshStandardMaterial({ color: egg.spotColor, emissive: egg.shellColor, emissiveIntensity: 0.6 })
    );
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.65;
    eggGroup.add(shell, band);

    eggZone.add(nest, eggGroup);
    arenaGroup.add(eggZone);
    handles.eggDisplays.push({ id: egg.id, group: eggGroup, baseY: 0.45 });
  }
  arenaGroup.add(createBoldBlockSign('EGGS', '#facc15', '#78350f', [26.2, 0.25, -3.5], -Math.PI / 2, 5.6));

  // Stylized Cyan/White "Pet Index" Booth at (24.5, 5.5)
  const kiosk = new THREE.Group();
  kiosk.position.set(24.5, 0, 5.5);
  kiosk.rotation.y = -Math.PI / 6;
  const kPad = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.14, 3.8),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.4 })
  );
  kPad.position.set(-2.6, 0.07, 0);
  const kBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 2.5, 2.2),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.35 })
  );
  kBody.position.y = 1.25;
  kBody.castShadow = true;
  const kRoof = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 0.6, 2.6),
    new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.3 })
  );
  kRoof.position.y = 2.8;
  kiosk.add(kPad, kBody, kRoof);
  arenaGroup.add(kiosk);
  arenaGroup.add(createBoldBlockSign('PET INDEX', '#38bdf8', '#0f172a', [24.5, 0.55, 5.5], -Math.PI / 6, 4.8));

  // Back-Right Partners Strip + "PARTNERS" Sign
  for (const partner of PARTNER_STATIONS) {
    const pZone = new THREE.Group();
    pZone.position.set(partner.position.x, 0.08, partner.position.z);

    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 0.25, 16), plinthMat);
    pad.position.y = 0.125;

    const mini = createMiniAvatar(partner.accentColor, '#ffffff');
    mini.position.y = 0.25;
    pZone.add(pad, mini);
    arenaGroup.add(pZone);
    handles.partnerDisplays.push({ id: partner.id, group: mini, baseY: 0.25 });
  }
  arenaGroup.add(createBoldBlockSign('PARTNERS', '#f43f5e', '#4c0519', [21.8, 0.4, -18.5], 0, 6.4));

  // =========================================================================
  // 5. CENTRAL 5,200-STUD BLUE 4-LANE HIGHWAY + START ARCH + MILESTONE GATES
  // =========================================================================
  const roadLen = Math.abs(ARENA_CONSTANTS.raceFinishZ - ARENA_CONSTANTS.raceStartZ) + 20;
  const roadCenterZ = (ARENA_CONSTANTS.raceStartZ + ARENA_CONSTANTS.raceFinishZ) / 2 - 8;
  const blueHighway = new THREE.Mesh(
    new THREE.BoxGeometry(14.4, 0.4, roadLen),
    new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: textures.blueTrackAlbedo,
      roughness: 0.5,
      metalness: 0.06,
    })
  );
  blueHighway.position.set(0, -0.14, roadCenterZ);
  blueHighway.receiveShadow = true;
  arenaGroup.add(blueHighway);

  // Crisp Roadside Stone Curbs framing the 5,200-stud Blue Highway against the darker grass
  const curbMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.55 });
  for (const side of [-1, 1]) {
    const highwayCurb = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.28, roadLen), curbMat);
    highwayCurb.position.set(side * 7.5, -0.02, roadCenterZ);
    highwayCurb.receiveShadow = true;
    arenaGroup.add(highwayCurb);
  }

  // Yellow Hazard Start Line Threshold right beneath the Checkered Start Gate
  const startHazardLine = new THREE.Mesh(
    new THREE.BoxGeometry(14.4, 0.04, 1.4),
    new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#eab308', emissiveIntensity: 0.25 })
  );
  startHazardLine.position.set(0, 0.085, ARENA_CONSTANTS.raceStartZ);
  arenaGroup.add(startHazardLine);

  // Checkered Start Arch at z = -24 (tall clearance so chase cam sees straight down the highway)
  const startArch = new THREE.Group();
  startArch.position.set(0, 0, ARENA_CONSTANTS.raceStartZ);
  for (const sx of [-7.6, 7.6]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 10.8, 12), darkFrameMat);
    col.position.set(sx, 5.4, 0);
    col.castShadow = true;
    startArch.add(col);
  }
  const startBanner = new THREE.Mesh(
    new THREE.BoxGeometry(15.6, 2.2, 0.35),
    new THREE.MeshStandardMaterial({ color: '#ffffff', map: textures.checkeredAlbedo, roughness: 0.45 })
  );
  startBanner.position.set(0, 9.4, 0);
  startBanner.castShadow = true;
  startArch.add(startBanner);
  arenaGroup.add(startArch);

  // Progressive Win Gates every ~500 studs along the 5,200-stud highway (+1W up to +20W Finish Arch)
  for (const m of TRACK_MILESTONES) {
    const isFinish = m.id === 'gate-finish';
    const gGroup = new THREE.Group();
    gGroup.position.set(0, 0.06, m.z);

    const accentMat = new THREE.MeshStandardMaterial({
      color: m.accentColor,
      emissive: m.accentColor,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });

    // Glowing floor gate threshold strip across the 4-lane highway
    const floorThreshold = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.05, 0.85), accentMat);
    floorThreshold.position.y = 0.025;
    gGroup.add(floorThreshold);

    // Shimmering translucent energy curtain inside the gate
    const gateMat = new THREE.MeshStandardMaterial({
      color: m.accentColor,
      emissive: m.accentColor,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: isFinish ? 0.32 : 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const gateHeight = isFinish ? 9.0 : 7.0;
    const gateBeam = new THREE.Mesh(new THREE.PlaneGeometry(14.0, gateHeight), gateMat);
    gateBeam.position.y = gateHeight / 2;
    gGroup.add(gateBeam);

    // Side Pillars with Gold Bases & Glowing Rings
    for (const sx of [-7.35, 7.35]) {
      const basePed = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.9, 1.15), goldWallMat);
      basePed.position.set(sx, 0.45, 0);
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.44, gateHeight + 0.6, 10),
        darkFrameMat
      );
      pillar.position.set(sx, (gateHeight + 0.6) / 2, 0);
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 10), accentMat);
      stripe.position.set(sx, gateHeight * 0.55, 0);
      gGroup.add(basePed, pillar, stripe);
    }

    // Overhead Arch Header Crossbeam
    const archHeader = new THREE.Mesh(new THREE.BoxGeometry(15.5, 1.25, 0.65), darkFrameMat);
    archHeader.position.set(0, gateHeight + 0.35, 0);
    const archNeonTrim = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.28, 0.72), accentMat);
    archNeonTrim.position.set(0, gateHeight - 0.22, 0);
    gGroup.add(archHeader, archNeonTrim);

    const labelSign = createBoldBlockSign(
      isFinish ? `FINISH +${m.winReward} WINS` : `${m.label.toUpperCase()} · +${m.winReward}W`,
      '#ffffff',
      '#0f172a',
      [0, gateHeight + 0.36 - 3.8 * 0.65, 0.38],
      0,
      14.2,
      0
    );
    labelSign.scale.setScalar(0.65);
    gGroup.add(labelSign);

    if (isFinish) {
      const finishBanner = new THREE.Mesh(
        new THREE.BoxGeometry(15.2, 2.2, 0.4),
        new THREE.MeshStandardMaterial({ color: '#ffffff', map: textures.checkeredAlbedo })
      );
      finishBanner.position.set(0, 9.6, 0);
      gGroup.add(finishBanner);
      handles.finishBanner = finishBanner;

      // Golden Trophy Cup above the 5,200-Stud Finish Arch
      const cupMat = new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.45,
        metalness: 0.85,
        roughness: 0.2,
      });
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.6, 1.5, 12), cupMat);
      cup.position.set(0, 11.9, 0);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 0.6, 12), cupMat);
      base.position.set(0, 10.9, 0);
      gGroup.add(cup, base);
    }

    arenaGroup.add(gGroup);
  }

  return handles;
}
