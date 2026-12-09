import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { soundEngine } from '../audio/soundEngine';
import {
  ARENA_CONSTANTS,
  EGG_STATIONS,
  GAMEPASS_CATALOG,
  InteractiveZone,
  PARTNER_STATIONS,
  PET_CATALOG,
  PetRarity,
  SHOE_UPGRADES,
  TRACK_MILESTONES,
  TREADMILL_STATIONS,
  WORLD_PORTALS,
  calculateRampedRaceSpeed,
  calculateTrainingGain,
  calculateWorldMoveSpeed,
  clampPlayerToPlayableBounds,
  findNearestInteractiveZone,
  getGroundHeightAt,
} from '../map/mapBlueprint';
import {
  AnimatedArenaHandles,
  CustomPetRig,
  RunnerRig,
  buildUpgradedSpeedArena,
  createCustomPetMesh,
  createRunnerRig,
} from './ArenaBuilder';
import { createProceduralTextures } from './proceduralTextures';

export type GameModeState = 'title' | 'playing' | 'paused' | 'gameover';
export type CameraMode = 'play' | 'orbit';
export type LightingPreset = 'day' | 'sunset' | 'twilight';

export interface RaceFinishSummary {
  trackName: string;
  clearTimeSeconds: number;
  winsEarned: number;
  peakMph: number;
}

export type PetVariant = 'normal' | 'golden' | 'rainbow';

export interface OwnedPet {
  id: string;
  catalogId: string;
  eggId: string;
  name: string;
  rarity: PetRarity;
  speciesIndex: number;
  variant: PetVariant;
  bonusMph: number;
  equipped: boolean;
  locked: boolean;
  bodyColor: string;
  crestColor: string;
  cardGradient: string;
}

export interface EggScreenAnchor {
  eggId: string;
  x: number;
  y: number;
  visible: boolean;
}

export interface GameSettings {
  musicVolume: number; // 0..100
  sfxVolume: number; // 0..100
  showYourPets: boolean;
  showOtherPets: boolean;
  eggParticles: boolean;
  speedTrails: boolean;
}

export const DEFAULT_GAME_SETTINGS: GameSettings = {
  musicVolume: 65,
  sfxVolume: 85,
  showYourPets: true,
  showOtherPets: true,
  eggParticles: true,
  speedTrails: true,
};

export interface HudSnapshot {
  mph: number;
  wins: number;
  equippedShoeId: string;
  ownedShoeIds: string[];
  petCount: number;
  petBonusMultiplier: number;
  ownedPets: OwnedPet[];
  discoveredPetVariants: Record<string, PetVariant[]>;
  autoDeletePetIds: string[];
  nearbyEggId: string | null;
  autoHatchEggId: string | null;
  maxEquippedPets: number;
  maxPetStorage: number;
  partnerCount: number;
  partnerBonusMultiplier: number;
  equippedPartnerId: string | null;
  ownedPartnerIds: string[];
  ownedGamepassIds: string[];
  activeTreadmillName: string | null;
  nearestZone: InteractiveZone | null;
  raceActive: boolean;
  raceTrackLabel: string | null;
  raceProgress: number;
  raceStuds: number;
  raceElapsed: number;
  bestRaceTime: number | null;
  autoRace: boolean;
  autoTrain: boolean;
  cameraMode: CameraMode;
  shiftLock: boolean;
  lightingPreset: LightingPreset;
  lastFinish: RaceFinishSummary | null;
  toastMessage: string | null;
  settings: GameSettings;
}

interface ParticleSlot {
  active: boolean;
  life: number;
  maxLife: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  scale: number;
  color: THREE.Color;
}

interface PetFollowerSlot {
  petId: string;
  rig: CustomPetRig;
  pos: THREE.Vector3;
  yaw: number;
}

const _vec3 = new THREE.Vector3();
const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();
const _dummyObj = new THREE.Object3D();

const PARTICLE_COUNT = 140;

export class SpeedArenaEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private orbitControls: OrbitControls;
  private isSoftwareGl: boolean;
  private textures: ReturnType<typeof createProceduralTextures>;
  private runner: RunnerRig;
  private arena: AnimatedArenaHandles;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private particleMesh: THREE.InstancedMesh;
  private particles: ParticleSlot[] = [];
  private particleCursor = 0;
  private petFollowers: PetFollowerSlot[] = [];
  private petFollowerKey = '__uninitialized__';

  private frameId = 0;
  private disposed = false;
  private lastTimeMs = performance.now();
  private elapsedSec = 0;
  private lastHudSyncAt = 0;

  // Game & simulation state
  private gameState: GameModeState = 'title';
  private cameraMode: CameraMode = 'play';
  private shiftLock = false;
  private camYaw = ARENA_CONSTANTS.spawnYaw;
  private camPitch = 0.28;
  private lastMouseX: number | null = null;
  private lastMouseY: number | null = null;
  private lightingPreset: LightingPreset = 'day';
  private keys = new Set<string>();
  private jumpBufferedUntil = 0;

  private playerPos = new THREE.Vector3(
    ARENA_CONSTANTS.spawnPosition.x,
    ARENA_CONSTANTS.spawnPosition.y,
    ARENA_CONSTANTS.spawnPosition.z
  );
  private playerYaw = ARENA_CONSTANTS.spawnYaw;
  private velY = 0;
  private grounded = true;
  private coyoteUntil = 0;
  private squashY = 1;
  private walkDistance = 0;

  private mph = 12;
  private wins = 0;
  private equippedShoeId = 'shoe-starter';
  private ownedShoeIds: string[] = ['shoe-starter'];
  private petCount = 1;
  private petBonusMultiplier = 1.1;
  private ownedPets: OwnedPet[] = [
    {
      id: 'pet-starter',
      catalogId: 'cat-pup',
      eggId: 'egg-meadow',
      name: 'Starter Pup',
      rarity: 'Common',
      speciesIndex: 0,
      variant: 'normal',
      bonusMph: 0.1,
      equipped: true,
      locked: false,
      bodyColor: '#d97706',
      crestColor: '#fbbf24',
      cardGradient: 'from-sky-400 to-blue-600',
    },
  ];
  private discoveredPetVariants: Record<string, PetVariant[]> = {
    'cat-pup': ['normal'],
  };
  private autoDeletePetIds: string[] = [];
  private nearbyEggId: string | null = null;
  private autoHatchEggId: string | null = null;
  private autoHatchCooldown = 0;
  private maxEquippedPets = ARENA_CONSTANTS.defaultMaxEquippedPets;
  private maxPetStorage = ARENA_CONSTANTS.defaultMaxPetStorage;
  private nextPetSeq = 1;
  private partnerCount = 0;
  private partnerBonusMultiplier = 1;
  private equippedPartnerId: string | null = null;
  private ownedPartnerIds: string[] = [];
  private ownedGamepassIds: string[] = [];

  private activeTreadmillId: string | null = null;
  private raceActive = false;
  private autoRace = false;
  private autoTrain = false;
  private raceElapsed = 0;
  private raceSpeedRamp = 0;
  private currentWorldSpeed = ARENA_CONSTANTS.normalWalkSpeed;
  private raceRunWins = 0;
  private clearedMilestones = new Set<string>();
  private bestRaceTime: number | null = null;
  private lastFinish: RaceFinishSummary | null = null;
  private trauma = 0;

  private toastMessage: string | null = null;
  private toastUntil = 0;
  private settings: GameSettings = SpeedArenaEngine.loadSavedSettings();

  private onHudChange: (snapshot: HudSnapshot) => void;
  private onGameStateChange: (state: GameModeState) => void;
  private onEggOverlayPosition: ((anchor: EggScreenAnchor | null) => void) | null = null;
  private onOpenIndex: (() => void) | null = null;
  private resizeObserver: ResizeObserver;

  constructor(
    container: HTMLElement,
    onHudChange: (snapshot: HudSnapshot) => void,
    onGameStateChange: (state: GameModeState) => void
  ) {
    this.container = container;
    this.onHudChange = onHudChange;
    this.onGameStateChange = onGameStateChange;

    this.isSoftwareGl = SpeedArenaEngine.detectSoftwareGl();

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#67d4f7');
    this.scene.fog = new THREE.FogExp2('#a5e7fb', 0.00028);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.2, 3200);
    this.camera.position.set(0, 23, 34);

    this.orbitControls = new OrbitControls(this.camera, this.renderer.domElement);
    this.orbitControls.enableDamping = !this.isSoftwareGl;
    this.orbitControls.dampingFactor = 0.07;
    this.orbitControls.maxPolarAngle = Math.PI * 0.48;
    this.orbitControls.minDistance = 8;
    this.orbitControls.maxDistance = 160;
    this.orbitControls.target.set(0, 2, -24);
    this.orbitControls.enabled = false;

    this.hemiLight = new THREE.HemisphereLight('#e0f7ff', '#166534', 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fffbeb', 1.65);
    this.sunLight.position.set(48, 72, 34);
    this.sunLight.castShadow = !this.isSoftwareGl;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.left = -52;
    this.sunLight.shadow.camera.right = 52;
    this.sunLight.shadow.camera.top = 48;
    this.sunLight.shadow.camera.bottom = -180;
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 230;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.02;
    this.scene.add(this.sunLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 0.4);
    rimLight.position.set(-40, 24, -120);
    this.scene.add(rimLight);

    this.textures = createProceduralTextures(this.renderer.capabilities.getMaxAnisotropy());
    this.arena = buildUpgradedSpeedArena(this.scene, this.textures);
    this.runner = createRunnerRig(this.textures.contactShadow);
    this.runner.root.position.copy(this.playerPos);
    this.recomputePetStats();
    this.scene.add(this.runner.root);

    // Pooled InstancedMesh particle ring buffer
    const pGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
    const pMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#38bdf8',
      emissiveIntensity: 0.65,
      roughness: 0.3,
    });
    this.particleMesh = new THREE.InstancedMesh(pGeo, pMat, PARTICLE_COUNT);
    this.particleMesh.frustumCulled = false;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.particles.push({
        active: false,
        life: 0,
        maxLife: 0.6,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        scale: 1,
        color: new THREE.Color('#38bdf8'),
      });
      _dummyObj.scale.setScalar(0);
      _dummyObj.updateMatrix();
      this.particleMesh.setMatrixAt(i, _dummyObj.matrix);
      this.particleMesh.setColorAt(i, new THREE.Color('#38bdf8'));
    }
    this.particleMesh.instanceMatrix.needsUpdate = true;
    this.scene.add(this.particleMesh);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('blur', this.onWindowBlur);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    document.addEventListener('pointerlockchange', this.onPointerLockChange);

    this.emitHudSnapshot(true);
    this.updateTitleFlyover(0);
    this.renderer.render(this.scene, this.camera);
    this.scheduleNextTick();
  }

  private static detectSoftwareGl(): boolean {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  }

  private handleResize(): void {
    if (this.disposed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.render(this.scene, this.camera);
  }

  private onWindowBlur = (): void => {
    this.keys.clear();
    this.lastMouseX = null;
    this.lastMouseY = null;
  };

  private onVisibilityChange = (): void => {
    if (document.hidden) {
      this.keys.clear();
      this.lastMouseX = null;
      this.lastMouseY = null;
    }
  };

  private onPointerLockChange = (): void => {
    this.lastMouseX = null;
    this.lastMouseY = null;
  };

  private onMouseMove = (e: MouseEvent): void => {
    if (this.gameState !== 'playing' || !this.shiftLock || this.cameraMode !== 'play') return;

    let dx = 0;
    let dy = 0;
    if (document.pointerLockElement === this.renderer.domElement) {
      dx = e.movementX || 0;
      dy = e.movementY || 0;
    } else {
      if (this.lastMouseX === null || this.lastMouseY === null) {
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        return;
      }
      dx = e.clientX - this.lastMouseX;
      dy = e.clientY - this.lastMouseY;
      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;
    }

    if (Math.abs(dx) > 180 || Math.abs(dy) > 180) return;

    const sensitivity = 0.0042;
    this.camYaw -= dx * sensitivity;
    this.camPitch = Math.max(-0.22, Math.min(1.12, this.camPitch + dy * sensitivity));
    this.playerYaw = this.camYaw;
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      if (this.gameState === 'playing') {
        e.preventDefault();
      }
    }

    if (e.repeat) {
      this.keys.add(e.code);
      return;
    }

    this.keys.add(e.code);

    if (this.gameState === 'title') {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        this.startPlay();
      }
      return;
    }

    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (this.gameState === 'playing') {
        this.setGameState('paused');
      } else if (this.gameState === 'paused') {
        this.setGameState('playing');
      }
      return;
    }

    if (this.gameState !== 'playing') return;

    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      e.preventDefault();
      this.toggleShiftLock();
    } else if (e.code === 'Space') {
      this.jumpBufferedUntil = this.elapsedSec + 0.14;
    } else if (e.code === 'KeyE') {
      if (this.nearbyEggId) {
        this.hatchEgg(this.nearbyEggId, 1);
      } else {
        this.interactWithNearest();
      }
    } else if (e.code === 'KeyV') {
      this.toggleCameraMode();
    } else if (e.code === 'KeyR') {
      if (this.nearbyEggId) {
        const multiCount = this.ownedGamepassIds.includes('gp-six-hatch') ? 6 : 3;
        this.hatchEgg(this.nearbyEggId, multiCount);
      } else {
        this.respawnAtHub();
      }
    } else if (e.code === 'KeyT') {
      if (this.nearbyEggId) {
        this.toggleAutoHatch(this.nearbyEggId);
      }
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
    if (e.code === 'Space' && this.velY > 0) {
      this.velY *= 0.45;
    }
  };

  public setGameState(next: GameModeState): void {
    this.gameState = next;
    document.body.dataset.state = next;
    this.keys.clear();
    if (next === 'playing') {
      this.orbitControls.enabled = this.cameraMode === 'orbit';
    } else {
      this.orbitControls.enabled = false;
      if (this.shiftLock) {
        this.toggleShiftLock(false);
      }
    }
    this.onGameStateChange(next);
    this.emitHudSnapshot(true);
  }

  public startPlay(): void {
    this.lastFinish = null;
    this.snapChaseCamera();
    this.setGameState('playing');
    this.applySettingsEffects();
    soundEngine.startMusicLoop();
    this.renderer.render(this.scene, this.camera);
    this.showToast('Step onto any Treadmill Island, or press Shift for Shift Lock!');
  }

  private static loadSavedSettings(): GameSettings {
    try {
      const raw = window.localStorage.getItem('apex-velocity-settings');
      if (!raw) return { ...DEFAULT_GAME_SETTINGS };
      const parsed = JSON.parse(raw) as Partial<GameSettings>;
      return {
        musicVolume:
          typeof parsed.musicVolume === 'number'
            ? Math.max(0, Math.min(100, parsed.musicVolume))
            : DEFAULT_GAME_SETTINGS.musicVolume,
        sfxVolume:
          typeof parsed.sfxVolume === 'number'
            ? Math.max(0, Math.min(100, parsed.sfxVolume))
            : DEFAULT_GAME_SETTINGS.sfxVolume,
        showYourPets:
          typeof parsed.showYourPets === 'boolean'
            ? parsed.showYourPets
            : DEFAULT_GAME_SETTINGS.showYourPets,
        showOtherPets:
          typeof parsed.showOtherPets === 'boolean'
            ? parsed.showOtherPets
            : DEFAULT_GAME_SETTINGS.showOtherPets,
        eggParticles:
          typeof parsed.eggParticles === 'boolean'
            ? parsed.eggParticles
            : DEFAULT_GAME_SETTINGS.eggParticles,
        speedTrails:
          typeof parsed.speedTrails === 'boolean'
            ? parsed.speedTrails
            : DEFAULT_GAME_SETTINGS.speedTrails,
      };
    } catch {
      return { ...DEFAULT_GAME_SETTINGS };
    }
  }

  private applySettingsEffects(): void {
    soundEngine.setMusicVolume(this.settings.musicVolume / 100);
    soundEngine.setSfxVolume(this.settings.sfxVolume / 100);
    this.runner.petOrb.visible = false;
    this.syncPetFollowers();
    this.runner.partnerClone.visible = Boolean(this.equippedPartnerId) && this.settings.showOtherPets;
  }

  public updateSettings(patch: Partial<GameSettings>): void {
    this.settings = { ...this.settings, ...patch };
    try {
      window.localStorage.setItem('apex-velocity-settings', JSON.stringify(this.settings));
    } catch {
      // Ignore storage quota errors
    }
    this.applySettingsEffects();
    this.emitHudSnapshot(true);
  }

  private snapChaseCamera(): void {
    const forwardX = -Math.sin(this.playerYaw);
    const forwardZ = -Math.cos(this.playerYaw);
    this.camera.position.set(
      this.playerPos.x - forwardX * 10.5,
      this.playerPos.y + 5.8,
      this.playerPos.z - forwardZ * 10.5
    );
    this.camera.lookAt(
      this.playerPos.x + forwardX * 6.0,
      this.playerPos.y + 2.1,
      this.playerPos.z + forwardZ * 6.0
    );
  }

  public toggleShiftLock(force?: boolean): void {
    const next = typeof force === 'boolean' ? force : !this.shiftLock;
    if (next === this.shiftLock) return;
    this.shiftLock = next;
    this.lastMouseX = null;
    this.lastMouseY = null;

    if (next) {
      if (this.cameraMode === 'orbit') {
        this.cameraMode = 'play';
        this.orbitControls.enabled = false;
      }
      this.camYaw = this.playerYaw;
      this.camPitch = 0.26;
      try {
        if (document.pointerLockElement !== this.renderer.domElement) {
          this.renderer.domElement.requestPointerLock?.();
        }
      } catch {
        // Fallback mousemove delta tracking works seamlessly even without pointer lock
      }
      this.showToast('Shift Lock ON — Move mouse to look & steer (Shift to unlock)');
    } else {
      try {
        if (document.pointerLockElement === this.renderer.domElement) {
          document.exitPointerLock?.();
        }
      } catch {
        // Ignore pointer lock exit errors
      }
      this.showToast('Shift Lock OFF');
    }
    this.emitHudSnapshot(true);
  }

  public toggleCameraMode(): void {
    if (this.shiftLock && this.cameraMode === 'play') {
      this.toggleShiftLock(false);
    }
    this.cameraMode = this.cameraMode === 'play' ? 'orbit' : 'play';
    this.orbitControls.enabled = this.cameraMode === 'orbit' && this.gameState === 'playing';
    if (this.cameraMode === 'orbit') {
      this.orbitControls.target.set(this.playerPos.x, 1.5, this.playerPos.z - 8);
    }
    this.showToast(
      this.cameraMode === 'orbit'
        ? 'Studio Inspect Mode: Drag to orbit, scroll to zoom'
        : 'Runner Chase Cam active'
    );
    this.emitHudSnapshot(true);
  }

  public setLightingPreset(preset: LightingPreset): void {
    this.lightingPreset = preset;
    if (preset === 'day') {
      this.scene.background = new THREE.Color('#67d4f7');
      this.scene.fog = new THREE.FogExp2('#a5e7fb', 0.00028);
      this.sunLight.color.set('#fffbeb');
      this.sunLight.intensity = 1.65;
      this.hemiLight.color.set('#e0f7ff');
      this.hemiLight.groundColor.set('#166534');
      this.hemiLight.intensity = 0.85;
    } else if (preset === 'sunset') {
      this.scene.background = new THREE.Color('#fb923c');
      this.scene.fog = new THREE.FogExp2('#fed7aa', 0.00042);
      this.sunLight.color.set('#fdba74');
      this.sunLight.intensity = 1.85;
      this.hemiLight.color.set('#fed7aa');
      this.hemiLight.groundColor.set('#312e81');
      this.hemiLight.intensity = 0.72;
    } else {
      this.scene.background = new THREE.Color('#0f172a');
      this.scene.fog = new THREE.FogExp2('#1e1b4b', 0.00055);
      this.sunLight.color.set('#93c5fd');
      this.sunLight.intensity = 1.25;
      this.hemiLight.color.set('#38bdf8');
      this.hemiLight.groundColor.set('#0f172a');
      this.hemiLight.intensity = 0.65;
    }
    this.emitHudSnapshot(true);
  }

  public respawnAtHub(): void {
    this.autoRace = false;
    this.autoTrain = false;
    this.playerPos.set(
      ARENA_CONSTANTS.spawnPosition.x,
      ARENA_CONSTANTS.spawnPosition.y,
      ARENA_CONSTANTS.spawnPosition.z
    );
    this.playerYaw = ARENA_CONSTANTS.spawnYaw;
    this.velY = 0;
    this.grounded = true;
    this.raceActive = false;
    this.raceElapsed = 0;
    this.raceSpeedRamp = 0;
    this.currentWorldSpeed = ARENA_CONSTANTS.normalWalkSpeed;
    this.raceRunWins = 0;
    this.clearedMilestones.clear();
    this.activeTreadmillId = null;
    this.runner.root.position.copy(this.playerPos);
    this.runner.root.rotation.y = this.playerYaw;
    this.snapPetFollowers();
    if (this.gameState === 'playing') {
      this.snapChaseCamera();
      this.renderer.render(this.scene, this.camera);
    }
    this.emitHudSnapshot(true);
  }

  private getBestUnlockedTreadmill() {
    let best = TREADMILL_STATIONS[0];
    for (const tm of TREADMILL_STATIONS) {
      if (this.mph >= tm.requiredMph && tm.tier >= best.tier) {
        best = tm;
      }
    }
    return best;
  }

  public teleportAndTrain(treadmillId: string): void {
    const tm = TREADMILL_STATIONS.find((t) => t.id === treadmillId);
    if (!tm) return;
    if (this.mph < tm.requiredMph) {
      this.showToast(`Reach ${tm.requiredMph} MPH to unlock ${tm.name}!`);
      return;
    }
    if (this.gameState !== 'playing') this.setGameState('playing');
    this.autoRace = false;
    this.autoTrain = false;
    this.raceActive = false;
    this.raceSpeedRamp = 0;
    this.currentWorldSpeed = ARENA_CONSTANTS.normalWalkSpeed;
    this.playerPos.set(tm.position.x, tm.position.y + tm.size.y, tm.position.z + 0.15);
    this.playerYaw = 0;
    this.activeTreadmillId = tm.id;
    this.runner.root.position.copy(this.playerPos);
    this.snapPetFollowers();
    this.snapChaseCamera();
    this.showToast(`Training on ${tm.name} (+${tm.mphPerSecond} base MPH/s)`);
    this.emitHudSnapshot(true);
  }

  public toggleAutoTrain(force?: boolean): void {
    const next = typeof force === 'boolean' ? force : !this.autoTrain;
    if (next === this.autoTrain) return;
    this.autoTrain = next;

    if (next) {
      if (this.gameState !== 'playing') this.setGameState('playing');
      this.autoRace = false;
      this.raceActive = false;
      const bestTm = this.getBestUnlockedTreadmill();
      this.playerPos.set(bestTm.position.x, bestTm.position.y + bestTm.size.y, bestTm.position.z + 0.15);
      this.playerYaw = 0;
      this.activeTreadmillId = bestTm.id;
      this.runner.root.position.copy(this.playerPos);
      this.runner.root.rotation.y = this.playerYaw;
      this.snapPetFollowers();
      if (!this.shiftLock) {
        this.snapChaseCamera();
      }
      soundEngine.playUpgradeChime();
      this.showToast(`Auto Train ON — ${bestTm.name} (+${bestTm.mphPerSecond} base MPH/s)`);
    } else {
      this.showToast('Auto Train OFF');
    }
    this.emitHudSnapshot(true);
  }

  public toggleAutoRace(force?: boolean): void {
    const next = typeof force === 'boolean' ? force : !this.autoRace;
    if (next === this.autoRace) return;
    this.autoRace = next;

    if (next) {
      if (this.gameState !== 'playing') this.setGameState('playing');
      this.autoTrain = false;
      this.playerPos.set(0, 0.06, ARENA_CONSTANTS.raceStartZ + 2.0);
      this.playerYaw = 0;
      if (!this.shiftLock) {
        this.camYaw = 0;
      }
      this.activeTreadmillId = null;
      this.raceActive = true;
      this.raceElapsed = 0;
      this.raceSpeedRamp = 0;
      this.currentWorldSpeed = ARENA_CONSTANTS.normalWalkSpeed;
      this.raceRunWins = 0;
      this.clearedMilestones.clear();
      this.runner.root.position.copy(this.playerPos);
      this.runner.root.rotation.y = this.playerYaw;
      this.snapPetFollowers();
      if (!this.shiftLock) {
        this.snapChaseCamera();
      }
      soundEngine.playUpgradeChime();
      this.showToast('Auto Race ON — Auto-running 26,000-Stud Track & Looping!');
    } else {
      this.showToast('Auto Race OFF');
    }
    this.emitHudSnapshot(true);
  }

  public startSprintRace(): void {
    if (this.gameState !== 'playing') this.setGameState('playing');
    this.autoRace = false;
    this.autoTrain = false;
    this.playerPos.set(0, 0.06, ARENA_CONSTANTS.raceStartZ + 2.0);
    this.playerYaw = 0;
    this.activeTreadmillId = null;
    this.raceActive = true;
    this.raceElapsed = 0;
    this.raceSpeedRamp = 0;
    this.currentWorldSpeed = ARENA_CONSTANTS.normalWalkSpeed;
    this.raceRunWins = 0;
    this.clearedMilestones.clear();
    this.runner.root.position.copy(this.playerPos);
    this.snapPetFollowers();
    this.snapChaseCamera();
    soundEngine.playUpgradeChime();
    this.showToast('26,000-Stud Sprint Started! Hold W or click Auto Race!');
    this.emitHudSnapshot(true);
  }

  public selectOrBuyShoe(shoeId: string): void {
    const shoe = SHOE_UPGRADES.find((s) => s.id === shoeId);
    if (!shoe) return;
    if (this.ownedShoeIds.includes(shoeId)) {
      this.equippedShoeId = shoeId;
      this.applyShoeVisuals(shoe.primaryColor, shoe.trailColor);
      soundEngine.playUpgradeChime();
      this.showToast(`Equipped ${shoe.name} (x${shoe.multiplier} Treadmill Gain)`);
      this.emitHudSnapshot(true);
      return;
    }
    if (this.wins >= shoe.winCost) {
      this.wins -= shoe.winCost;
      this.ownedShoeIds = [...this.ownedShoeIds, shoeId];
      this.equippedShoeId = shoeId;
      this.applyShoeVisuals(shoe.primaryColor, shoe.trailColor);
      this.spawnParticles(this.playerPos, shoe.trailColor, 20);
      soundEngine.playUpgradeChime();
      this.showToast(`Unlocked & Equipped ${shoe.name} (x${shoe.multiplier})!`);
      this.emitHudSnapshot(true);
    } else {
      this.showToast(`Need ${shoe.winCost - this.wins} more Wins to unlock ${shoe.name}`);
    }
  }

  private recomputePetStats(): void {
    const equipped = this.ownedPets.filter((p) => p.equipped);
    this.petCount = equipped.length;
    this.petBonusMultiplier = Number((1 + equipped.reduce((sum, p) => sum + p.bonusMph, 0)).toFixed(2));
    this.runner.petOrb.visible = false;
    this.syncPetFollowers();
  }

  private disposePetFollowers(): void {
    for (const slot of this.petFollowers) {
      this.scene.remove(slot.rig.root);
      slot.rig.root.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
    }
    this.petFollowers = [];
  }

  private computePetTargetPos(index: number, count: number, out: THREE.Vector3): THREE.Vector3 {
    let localX = 0;
    let localBack = 2.1;
    if (count === 1) {
      localX = 1.45;
      localBack = 1.9;
    } else if (count === 2) {
      localX = index === 0 ? -1.45 : 1.45;
      localBack = 2.0;
    } else {
      const row = Math.floor(index / 3);
      const rowStart = row * 3;
      const itemsInRow = Math.min(3, count - rowStart);
      const col = index - rowStart;
      localX = (col - (itemsInRow - 1) / 2) * 1.75;
      localBack = 2.15 + row * 1.65;
    }

    const rightX = Math.cos(this.playerYaw);
    const rightZ = -Math.sin(this.playerYaw);
    const backX = Math.sin(this.playerYaw);
    const backZ = Math.cos(this.playerYaw);

    const tx = this.playerPos.x + rightX * localX + backX * localBack;
    const tz = this.playerPos.z + rightZ * localX + backZ * localBack;
    const groundY = getGroundHeightAt(tx, tz);
    const ty = this.activeTreadmillId ? Math.max(groundY, this.playerPos.y - 0.15) : groundY;
    return out.set(tx, ty, tz);
  }

  private syncPetFollowers(): void {
    const equipped = this.settings.showYourPets ? this.ownedPets.filter((p) => p.equipped) : [];
    const nextKey = equipped.map((p) => `${p.id}:${p.variant}`).join('|');
    if (nextKey === this.petFollowerKey) return;
    this.petFollowerKey = nextKey;

    const prevPositions = new Map<string, { pos: THREE.Vector3; yaw: number }>();
    for (const slot of this.petFollowers) {
      prevPositions.set(slot.petId, { pos: slot.pos.clone(), yaw: slot.yaw });
    }

    this.disposePetFollowers();

    for (let i = 0; i < equipped.length; i++) {
      const pet = equipped[i];
      const rarity =
        pet.rarity ?? PET_CATALOG.find((c) => c.id === pet.catalogId)?.rarity ?? 'Common';
      const rig = createCustomPetMesh(
        {
          rarity,
          bodyColor: pet.bodyColor,
          crestColor: pet.crestColor,
          variant: pet.variant,
        },
        this.textures.contactShadow
      );

      const prev = prevPositions.get(pet.id);
      const pos = prev
        ? prev.pos
        : this.computePetTargetPos(i, equipped.length, new THREE.Vector3());
      const yaw = prev ? prev.yaw : this.playerYaw;

      rig.root.position.copy(pos);
      rig.root.rotation.y = yaw;
      this.scene.add(rig.root);

      this.petFollowers.push({
        petId: pet.id,
        rig,
        pos,
        yaw,
      });
    }
  }

  private snapPetFollowers(): void {
    const count = this.petFollowers.length;
    for (let i = 0; i < count; i++) {
      const slot = this.petFollowers[i];
      this.computePetTargetPos(i, count, slot.pos);
      slot.yaw = this.playerYaw;
      slot.rig.root.position.copy(slot.pos);
      slot.rig.root.rotation.y = slot.yaw;
    }
  }

  private updatePetFollowers(dt: number): void {
    const count = this.petFollowers.length;
    if (count === 0) return;

    const chaseAlpha = 1 - Math.exp(-10.5 * dt);
    const turnAlpha = 1 - Math.exp(-12 * dt);

    for (let i = 0; i < count; i++) {
      const slot = this.petFollowers[i];
      const target = this.computePetTargetPos(i, count, _vec3);
      const dx = target.x - slot.pos.x;
      const dz = target.z - slot.pos.z;
      const horizDist = Math.hypot(dx, dz);

      if (horizDist > 28) {
        slot.pos.copy(target);
        slot.yaw = this.playerYaw;
      } else {
        slot.pos.x = THREE.MathUtils.lerp(slot.pos.x, target.x, chaseAlpha);
        slot.pos.z = THREE.MathUtils.lerp(slot.pos.z, target.z, chaseAlpha);
        slot.pos.y = THREE.MathUtils.damp(slot.pos.y, target.y, 12, dt);

        const desiredYaw = horizDist > 0.35 ? Math.atan2(-dx, -dz) : this.playerYaw;
        let diff = desiredYaw - slot.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        slot.yaw += diff * turnAlpha;
      }

      slot.rig.root.position.copy(slot.pos);
      slot.rig.root.rotation.y = slot.yaw;

      const phase = this.elapsedSec * 4.2 + i * 1.35;
      slot.rig.visualRoot.position.y = 0.85 + Math.sin(phase) * 0.14;
      slot.rig.visualRoot.rotation.x = -Math.min(0.24, horizDist * 0.055);

      if (slot.rig.leftWing && slot.rig.rightWing) {
        const flap = Math.sin(this.elapsedSec * 9.5 + i * 1.1) * 0.46;
        slot.rig.leftWing.rotation.z = flap;
        slot.rig.rightWing.rotation.z = -flap;
      }
      if (slot.rig.haloRing) {
        slot.rig.haloRing.rotation.z += dt * 1.8;
        slot.rig.haloRing.rotation.y += dt * 1.1;
      }
      if (slot.rig.floatingCrown) {
        slot.rig.floatingCrown.position.y = 0.66 + Math.sin(this.elapsedSec * 3.5 + i) * 0.07;
        slot.rig.floatingCrown.rotation.y += dt * 1.4;
      }
      if (slot.rig.orbitalRing) {
        slot.rig.orbitalRing.rotation.y += dt * 2.2;
      }
      if (slot.rig.tail) {
        slot.rig.tail.rotation.y = Math.sin(this.elapsedSec * 8.5 + i) * 0.45;
      }
      if (slot.rig.rainbowMaterials.length > 0) {
        const hue = (this.elapsedSec * 0.35 + i * 0.16) % 1;
        for (const mat of slot.rig.rainbowMaterials) {
          mat.color.setHSL(hue, 0.88, 0.58);
          mat.emissive.setHSL((hue + 0.15) % 1, 0.85, 0.45);
        }
      }
    }
  }

  public setUiCallbacks(callbacks: {
    onEggOverlayPosition?: (anchor: EggScreenAnchor | null) => void;
    onOpenIndex?: () => void;
  }): void {
    this.onEggOverlayPosition = callbacks.onEggOverlayPosition ?? null;
    this.onOpenIndex = callbacks.onOpenIndex ?? null;
  }

  public toggleAutoDeletePet(catalogId: string): void {
    if (this.autoDeletePetIds.includes(catalogId)) {
      this.autoDeletePetIds = this.autoDeletePetIds.filter((id) => id !== catalogId);
    } else {
      this.autoDeletePetIds = [...this.autoDeletePetIds, catalogId];
    }
    this.emitHudSnapshot(true);
  }

  public toggleAutoHatch(eggId: string, force?: boolean): void {
    const next = typeof force === 'boolean' ? (force ? eggId : null) : this.autoHatchEggId === eggId ? null : eggId;
    if (next) {
      const egg = EGG_STATIONS.find((e) => e.id === next);
      if (!egg) return;
      if (this.wins < egg.winCost) {
        this.showToast(`Need ${egg.winCost - this.wins} more Wins to Auto Hatch ${egg.name}`);
        return;
      }
      this.autoHatchEggId = next;
      this.autoHatchCooldown = 0;
      this.showToast(`Auto Hatch ON for ${egg.name}`);
    } else {
      this.autoHatchEggId = null;
      this.showToast('Auto Hatch OFF');
    }
    this.emitHudSnapshot(true);
  }

  private rollPetFromEgg(eggId: string): {
    catalogId: string;
    name: string;
    rarity: PetRarity;
    speciesIndex: number;
    bodyColor: string;
    crestColor: string;
    bonusMph: number;
    cardGradient: string;
    variant: PetVariant;
  } {
    const egg = EGG_STATIONS.find((e) => e.id === eggId) || EGG_STATIONS[0];
    let luckBoost = 1;
    if (this.ownedGamepassIds.includes('gp-lucky')) luckBoost += 1.0;
    if (this.ownedGamepassIds.includes('gp-extra-lucky')) luckBoost += 2.5;
    if (this.ownedGamepassIds.includes('gp-ultra-lucky')) luckBoost += 4.0;
    const secretMult = this.ownedGamepassIds.includes('gp-secret-hunter') ? 3 : 1;

    // Weight drops: rarer slots (index >= 4) scale up with luckBoost & secretMult
    const weighted = egg.drops.map((drop, idx) => {
      const entry = PET_CATALOG.find((c) => c.id === drop.petId) || PET_CATALOG[0];
      let w = drop.chancePercent;
      if (idx >= 4) {
        w *= luckBoost;
      }
      if (entry.rarity === 'Exotic' || entry.rarity === 'Secret') {
        w *= secretMult;
      }
      return { drop, entry, weight: w };
    });

    const totalWeight = weighted.reduce((acc, item) => acc + item.weight, 0);
    let r = Math.random() * totalWeight;
    let chosen = weighted[0];
    for (const item of weighted) {
      r -= item.weight;
      if (r <= 0) {
        chosen = item;
        break;
      }
    }

    const hasMagic = this.ownedGamepassIds.includes('gp-magic-eggs');
    const variantRoll = Math.random() + (luckBoost - 1) * 0.04;
    let variant: PetVariant = 'normal';
    let variantMult = 1;
    let variantPrefix = '';
    if (hasMagic && variantRoll > 0.94) {
      variant = 'rainbow';
      variantMult = 2.2;
      variantPrefix = 'Rainbow ';
    } else if ((hasMagic && variantRoll > 0.72) || variantRoll > 0.9) {
      variant = 'golden';
      variantMult = 1.6;
      variantPrefix = 'Golden ';
    }

    const rarityGradientMap: Record<string, string> = {
      Common: 'from-sky-400 to-blue-600',
      Rare: 'from-lime-400 to-green-600',
      Epic: 'from-fuchsia-400 to-purple-600',
      Legendary: 'from-yellow-300 to-amber-500',
      Mythic: 'from-violet-400 to-purple-700',
      Exotic: 'from-rose-400 to-red-600',
      Secret: 'from-emerald-300 to-green-600',
    };

    const cardGradient =
      variant === 'rainbow'
        ? 'from-rose-400 via-amber-300 to-cyan-400'
        : variant === 'golden'
          ? 'from-amber-300 to-orange-500'
          : rarityGradientMap[chosen.entry.rarity] || 'from-sky-400 to-blue-600';

    return {
      catalogId: chosen.entry.id,
      name: `${variantPrefix}${chosen.entry.name}`,
      rarity: chosen.entry.rarity,
      speciesIndex: chosen.entry.speciesIndex,
      bodyColor: chosen.entry.bodyColor,
      crestColor: chosen.entry.crestColor,
      bonusMph: Number(Math.max(egg.petBonusMph, chosen.entry.bonusMph * variantMult).toFixed(2)),
      cardGradient,
      variant,
    };
  }

  public hatchEgg(eggId: string, count = 1): void {
    const egg = EGG_STATIONS.find((e) => e.id === eggId);
    if (!egg) return;
    const requested = Math.max(1, count);
    if (this.ownedPets.length >= this.maxPetStorage) {
      this.autoHatchEggId = null;
      this.showToast(`Pet storage full (${this.maxPetStorage}/${this.maxPetStorage})! Expand storage or clear pets.`);
      this.emitHudSnapshot(true);
      return;
    }
    if (this.wins < egg.winCost) {
      this.autoHatchEggId = null;
      this.showToast(`Need ${egg.winCost - this.wins} more Wins to hatch ${egg.name}`);
      this.emitHudSnapshot(true);
      return;
    }

    const affordable = Math.floor(this.wins / egg.winCost);
    const spaceLeft = this.maxPetStorage - this.ownedPets.length;
    const actualCount = Math.min(requested, affordable, spaceLeft);
    if (actualCount <= 0) return;

    this.wins -= egg.winCost * actualCount;

    const keptPets: OwnedPet[] = [];
    let autoDeletedCount = 0;
    let lastHatchedName = '';

    for (let i = 0; i < actualCount; i++) {
      const rolled = this.rollPetFromEgg(egg.id);
      lastHatchedName = rolled.name;

      // Record discovery in Index regardless of auto-delete
      const existingVars = this.discoveredPetVariants[rolled.catalogId] || [];
      if (!existingVars.includes(rolled.variant)) {
        this.discoveredPetVariants = {
          ...this.discoveredPetVariants,
          [rolled.catalogId]: [...existingVars, rolled.variant],
        };
      }

      if (this.autoDeletePetIds.includes(rolled.catalogId)) {
        autoDeletedCount++;
        continue;
      }

      const seq = this.nextPetSeq++;
      const currentlyEquipped =
        this.ownedPets.filter((p) => p.equipped).length + keptPets.filter((p) => p.equipped).length;
      const autoEquip = currentlyEquipped < this.maxEquippedPets;

      keptPets.push({
        id: `pet-${seq}`,
        catalogId: rolled.catalogId,
        eggId: egg.id,
        name: rolled.name,
        rarity: rolled.rarity,
        speciesIndex: rolled.speciesIndex,
        variant: rolled.variant,
        bonusMph: rolled.bonusMph,
        equipped: autoEquip,
        locked: false,
        bodyColor: rolled.bodyColor,
        crestColor: rolled.crestColor,
        cardGradient: rolled.cardGradient,
      });
    }

    if (keptPets.length > 0) {
      this.ownedPets = [...keptPets.reverse(), ...this.ownedPets];
      this.recomputePetStats();
    }

    if (this.settings.eggParticles) {
      const burstOrigin = this.petFollowers[0]?.pos ?? this.playerPos;
      this.spawnParticles(burstOrigin, egg.shellColor, 18 + actualCount * 4);
    }
    soundEngine.playUpgradeChime();

    if (actualCount === 1) {
      if (autoDeletedCount > 0) {
        this.showToast(`Hatched ${lastHatchedName} (Auto-Deleted)`);
      } else {
        const hatched = keptPets[0];
        this.showToast(
          hatched.equipped
            ? `Hatched & Equipped ${hatched.name}! Pet Boost: x${this.petBonusMultiplier.toFixed(1)}`
            : `Hatched ${hatched.name} into Bag! (Slots ${this.petCount}/${this.maxEquippedPets})`
        );
      }
    } else {
      this.showToast(
        `Hatched ${actualCount}x ${egg.name}! (${keptPets.length} kept${
          autoDeletedCount > 0 ? `, ${autoDeletedCount} auto-deleted` : ''
        })`
      );
    }

    this.emitHudSnapshot(true);
  }

  public toggleEquipPet(petId: string): void {
    const target = this.ownedPets.find((p) => p.id === petId);
    if (!target) return;
    if (target.equipped) {
      this.ownedPets = this.ownedPets.map((p) => (p.id === petId ? { ...p, equipped: false } : p));
    } else {
      const equippedCount = this.ownedPets.filter((p) => p.equipped).length;
      if (equippedCount >= this.maxEquippedPets) {
        this.showToast(`All ${this.maxEquippedPets} equip slots are full! Unequip one or buy +3 Pets in Shop.`);
        return;
      }
      this.ownedPets = this.ownedPets.map((p) => (p.id === petId ? { ...p, equipped: true } : p));
    }
    this.recomputePetStats();
    soundEngine.playUpgradeChime();
    this.emitHudSnapshot(true);
  }

  public equipBestPets(): void {
    if (this.ownedPets.length === 0) {
      this.showToast('Hatch a Pet Egg first to equip companions!');
      return;
    }
    const sorted = [...this.ownedPets].sort((a, b) => b.bonusMph - a.bonusMph);
    const bestIds = new Set(sorted.slice(0, this.maxEquippedPets).map((p) => p.id));
    this.ownedPets = this.ownedPets.map((p) => ({ ...p, equipped: bestIds.has(p.id) }));
    this.recomputePetStats();
    soundEngine.playUpgradeChime();
    this.showToast(`Equipped Best Pets (${this.petCount}/${this.maxEquippedPets}) · x${this.petBonusMultiplier.toFixed(1)}`);
    this.emitHudSnapshot(true);
  }

  public unequipAllPets(): void {
    this.ownedPets = this.ownedPets.map((p) => ({ ...p, equipped: false }));
    this.recomputePetStats();
    this.showToast('Unequipped all pets');
    this.emitHudSnapshot(true);
  }

  public toggleLockPet(petId: string): void {
    this.ownedPets = this.ownedPets.map((p) => (p.id === petId ? { ...p, locked: !p.locked } : p));
    this.emitHudSnapshot(true);
  }

  public deletePet(petId: string): void {
    const target = this.ownedPets.find((p) => p.id === petId);
    if (!target) return;
    if (target.locked) {
      this.showToast(`${target.name} is locked! Unlock it first before removing.`);
      return;
    }
    this.ownedPets = this.ownedPets.filter((p) => p.id !== petId);
    this.recomputePetStats();
    this.showToast(`Removed ${target.name}`);
    this.emitHudSnapshot(true);
  }

  public upgradePetEquipSlots(): void {
    const cost = 5;
    if (this.maxEquippedPets >= 10) {
      this.showToast('Max Pet equip capacity reached (10/10)!');
      return;
    }
    if (this.wins < cost) {
      this.showToast(`Need ${cost - this.wins} more Wins to add +1 Pet Equip Slot`);
      return;
    }
    this.wins -= cost;
    this.maxEquippedPets += 1;
    soundEngine.playUpgradeChime();
    this.showToast(`Pet Equip Capacity upgraded to ${this.maxEquippedPets}!`);
    this.emitHudSnapshot(true);
  }

  public upgradePetStorage(): void {
    const cost = 3;
    if (this.wins < cost) {
      this.showToast(`Need ${cost - this.wins} more Wins to add +15 Pet Storage`);
      return;
    }
    this.wins -= cost;
    this.maxPetStorage += 15;
    soundEngine.playUpgradeChime();
    this.showToast(`Pet Storage expanded to ${this.maxPetStorage}!`);
    this.emitHudSnapshot(true);
  }

  public recruitPartner(partnerId: string): void {
    const partner = PARTNER_STATIONS.find((p) => p.id === partnerId);
    if (!partner) return;
    if (this.ownedPartnerIds.includes(partnerId)) {
      this.equippedPartnerId = partnerId;
      this.partnerBonusMultiplier = partner.bonusMultiplier;
      this.runner.partnerClone.visible = true;
      soundEngine.playUpgradeChime();
      this.showToast(`Equipped ${partner.name} (x${partner.bonusMultiplier} Treadmill Gain)`);
      this.emitHudSnapshot(true);
      return;
    }
    if (this.wins < partner.winCost) {
      this.showToast(`Need ${partner.winCost - this.wins} more Wins to recruit ${partner.name}`);
      return;
    }
    this.wins -= partner.winCost;
    this.ownedPartnerIds = [...this.ownedPartnerIds, partnerId];
    this.equippedPartnerId = partnerId;
    this.partnerCount = this.ownedPartnerIds.length;
    this.partnerBonusMultiplier = partner.bonusMultiplier;
    this.runner.partnerClone.visible = true;
    this.spawnParticles(this.runner.partnerClone.getWorldPosition(_vec3), partner.accentColor, 24);
    soundEngine.playUpgradeChime();
    this.showToast(`Recruited & Equipped ${partner.name}! x${partner.bonusMultiplier} Treadmill Boost`);
    this.emitHudSnapshot(true);
  }

  public buyGamepass(passId: string): void {
    const pass = GAMEPASS_CATALOG.find((g) => g.id === passId);
    if (!pass) return;
    if (this.ownedGamepassIds.includes(passId)) {
      this.showToast(`${pass.name} is already active!`);
      return;
    }
    this.ownedGamepassIds = [...this.ownedGamepassIds, passId];
    if (passId === 'gp-plus3-pets') {
      this.maxEquippedPets += 3;
    }
    this.spawnParticles(this.playerPos, '#fbbf24', 28);
    soundEngine.playRaceFinishFanfare();
    this.showToast(`Unlocked ${pass.name} (${pass.robuxCost.toLocaleString()} Robux)!`);
    this.emitHudSnapshot(true);
  }

  public interactWithNearest(): void {
    const zone = this.getNearestZone();
    if (!zone) return;
    if (zone.type === 'treadmill') {
      this.teleportAndTrain(zone.id);
    } else if (zone.type === 'shoe') {
      this.selectOrBuyShoe(zone.id);
    } else if (zone.type === 'egg') {
      this.hatchEgg(zone.id, 1);
    } else if (zone.type === 'pet-index') {
      this.onOpenIndex?.();
    } else if (zone.type === 'partner') {
      this.recruitPartner(zone.id);
    } else if (zone.type === 'race-start') {
      this.startSprintRace();
    } else if (zone.type === 'portal') {
      const portal = WORLD_PORTALS[0];
      if (this.wins >= portal.requiredWins) {
        this.mph += 100;
        this.spawnParticles(this.playerPos, portal.accentColor, 26);
        soundEngine.playRaceFinishFanfare();
        this.showToast('Velocity Energy Core surge activated: +100 Bonus MPH!');
      } else {
        this.showToast(`Energy Core unlocks at ${portal.requiredWins} Wins!`);
      }
      this.emitHudSnapshot(true);
    }
  }

  private applyShoeVisuals(primary: string, trail: string): void {
    this.runner.leftShoeAccent.color.set(primary);
    this.runner.leftShoeAccent.emissive.set(trail);
    this.runner.rightShoeAccent.color.set(primary);
    this.runner.rightShoeAccent.emissive.set(trail);
  }

  private showToast(msg: string): void {
    this.toastMessage = msg;
    this.toastUntil = this.elapsedSec + 3.2;
    this.emitHudSnapshot(true);
  }

  private spawnParticles(origin: THREE.Vector3, hexColor: string, count: number): void {
    for (let i = 0; i < count; i++) {
      const slot = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % PARTICLE_COUNT;
      slot.active = true;
      slot.life = 0;
      slot.maxLife = 0.45 + Math.random() * 0.4;
      slot.pos.set(
        origin.x + (Math.random() - 0.5) * 0.8,
        origin.y + 0.5 + Math.random() * 0.8,
        origin.z + (Math.random() - 0.5) * 0.8
      );
      slot.vel.set(
        (Math.random() - 0.5) * 7,
        2.5 + Math.random() * 5,
        (Math.random() - 0.5) * 7
      );
      slot.scale = 0.7 + Math.random() * 0.8;
      slot.color.set(hexColor);
    }
  }

  private getNearestZone(): InteractiveZone | null {
    return findNearestInteractiveZone(
      this.playerPos.x,
      this.playerPos.z,
      this.mph,
      this.equippedShoeId,
      this.ownedShoeIds,
      this.wins
    );
  }

  private scheduleNextTick(): void {
    if (this.disposed) return;
    if (this.isSoftwareGl) {
      this.afterDraw(() => {
        if (!this.disposed) this.tick();
      });
    } else {
      this.frameId = requestAnimationFrame(() => this.tick());
    }
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private tick(): void {
    if (this.disposed) return;

    const nowMs = performance.now();
    const rawDt = (nowMs - this.lastTimeMs) / 1000;
    this.lastTimeMs = nowMs;
    const maxStep = this.isSoftwareGl ? 0.28 : 0.05;
    const dt = Math.min(Math.max(rawDt, 0.001), maxStep);
    this.elapsedSec += dt;

    this.updateAmbientWorld(dt);

    if (this.gameState === 'title') {
      this.updateTitleFlyover(dt);
      this.updatePetFollowers(dt);
    } else if (this.gameState === 'playing') {
      this.updateSimulation(dt);
      this.updatePetFollowers(dt);
      this.updatePlayCamera(dt);
    }

    this.updateParticles(dt);

    this.renderer.render(this.scene, this.camera);
    this.updateEggOverlayProjection();
    if (this.elapsedSec - this.lastHudSyncAt >= 0.14) {
      this.emitHudSnapshot(false);
    }

    this.scheduleNextTick();
  }

  private updateEggOverlayProjection(): void {
    if (!this.onEggOverlayPosition) return;
    if (this.gameState !== 'playing' || !this.nearbyEggId) {
      this.onEggOverlayPosition(null);
      return;
    }
    const egg = EGG_STATIONS.find((e) => e.id === this.nearbyEggId);
    if (!egg) {
      this.onEggOverlayPosition(null);
      return;
    }

    _vec3.set(egg.position.x, egg.position.y + 2.75, egg.position.z);
    _vec3.project(this.camera);

    const visible = _vec3.z >= -1 && _vec3.z <= 1;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const x = ((_vec3.x + 1) * 0.5) * width;
    const y = ((-_vec3.y + 1) * 0.5) * height;

    this.onEggOverlayPosition({
      eggId: egg.id,
      x,
      y,
      visible,
    });
  }

  private updateAmbientWorld(dt: number): void {
    for (const belt of this.arena.treadmillBelts) {
      if (belt.material.map) {
        belt.material.map.offset.y -= dt * belt.tierSpeed * 0.75;
      }
    }
    for (let i = 0; i < this.arena.shoeDisplays.length; i++) {
      const disp = this.arena.shoeDisplays[i];
      disp.group.rotation.y += dt * 1.1;
      disp.group.position.y = disp.baseY + Math.sin(this.elapsedSec * 2.2 + i) * 0.1;
    }
    for (let i = 0; i < this.arena.eggDisplays.length; i++) {
      const egg = this.arena.eggDisplays[i];
      egg.group.rotation.y += dt * 0.85;
      egg.group.position.y = egg.baseY + Math.sin(this.elapsedSec * 2.5 + i * 1.2) * 0.08;
    }
    for (let i = 0; i < this.arena.partnerDisplays.length; i++) {
      const p = this.arena.partnerDisplays[i];
      p.group.position.y = p.baseY + Math.abs(Math.sin(this.elapsedSec * 3.0 + i)) * 0.12;
    }
    for (const vortex of this.arena.portalVortexes) {
      vortex.rotation.y += dt * 1.6;
      vortex.rotation.x += dt * 0.8;
    }
    for (const gear of this.arena.gears) {
      gear.rotation.z += dt * 0.45;
    }
    for (let i = 0; i < this.arena.clouds.length; i++) {
      const c = this.arena.clouds[i];
      c.position.x += Math.sin(this.elapsedSec * 0.18 + i) * dt * 0.35;
    }
  }

  private updateTitleFlyover(_dt: number): void {
    // High-angle scenic hub overview matching the reference framing (symmetrical dual treadmill islands + straight blue highway)
    const sway = Math.sin(this.elapsedSec * 0.25) * 6.5;
    this.camera.position.set(sway, 22.5, 34);
    this.camera.lookAt(0, 2.2, -32);
  }

  private updateSimulation(dt: number): void {
    let strafeInput = 0;
    let forwardInput = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forwardInput += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forwardInput -= 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) strafeInput -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) strafeInput += 1;

    let moveX = strafeInput;
    let moveZ = -forwardInput;
    if (this.autoRace) {
      // Auto Race runs continuously straight down the 5,200-stud highway (-Z), while Shift Lock lets you look around
      moveX = strafeInput * 0.45;
      moveZ = -1;
      if (this.shiftLock) {
        this.playerYaw = this.camYaw;
      }
    } else if (this.shiftLock) {
      const fwdX = -Math.sin(this.camYaw);
      const fwdZ = -Math.cos(this.camYaw);
      const rightX = Math.cos(this.camYaw);
      const rightZ = -Math.sin(this.camYaw);
      moveX = fwdX * forwardInput + rightX * strafeInput;
      moveZ = fwdZ * forwardInput + rightZ * strafeInput;
      this.playerYaw = this.camYaw;
    }

    const moving = moveX !== 0 || moveZ !== 0;
    if (moving && this.autoTrain) {
      this.autoTrain = false;
    }
    const shoe = SHOE_UPGRADES.find((s) => s.id === this.equippedShoeId) || SHOE_UPGRADES[0];

    let standingTm = null;
    for (const tm of TREADMILL_STATIONS) {
      const dx = Math.abs(this.playerPos.x - tm.position.x);
      const dz = Math.abs(this.playerPos.z - tm.position.z);
      if (dx <= tm.size.x * 0.54 && dz <= tm.size.z * 0.54 && this.mph >= tm.requiredMph) {
        standingTm = tm;
        break;
      }
    }

    if (this.autoTrain && !moving) {
      const bestTm = this.getBestUnlockedTreadmill();
      if (!standingTm || bestTm.id !== standingTm.id) {
        standingTm = bestTm;
        this.playerPos.set(bestTm.position.x, bestTm.position.y + bestTm.size.y, bestTm.position.z + 0.15);
        this.playerYaw = 0;
        this.spawnParticles(this.playerPos, bestTm.accentColor, 14);
        soundEngine.playUpgradeChime();
        this.showToast(`Auto Train upgraded to ${bestTm.name} (+${bestTm.mphPerSecond} base MPH/s)!`);
      }
    }

    if (standingTm && !moving) {
      this.activeTreadmillId = standingTm.id;
      const speedPassMult = this.ownedGamepassIds.includes('gp-2x-speed') ? 2 : 1;
      const vipSpeedMult = this.ownedGamepassIds.includes('gp-vip') ? 1.5 : 1;
      const totalBoosts = this.petBonusMultiplier * this.partnerBonusMultiplier * speedPassMult * vipSpeedMult;
      const gain = calculateTrainingGain(standingTm.mphPerSecond, shoe.multiplier, totalBoosts, dt);
      this.mph += gain;
      if (!this.shiftLock) {
        this.playerYaw = 0;
      }
      this.walkDistance += dt * (8 + standingTm.tier * 2.5);
      soundEngine.playFootstep(0.6);
      if (this.settings.speedTrails && Math.random() < dt * 8) {
        this.spawnParticles(this.playerPos, standingTm.accentColor, 1);
      }
    } else {
      this.activeTreadmillId = null;
    }

    const isRacing = this.raceActive || this.playerPos.z <= ARENA_CONSTANTS.raceStartZ;
    if (isRacing) {
      if (moving) {
        this.raceSpeedRamp = Math.min(1, this.raceSpeedRamp + dt / 4.0);
      } else {
        this.raceSpeedRamp = Math.max(0, this.raceSpeedRamp - dt * 1.5);
      }
    } else {
      this.raceSpeedRamp = 0;
    }

    const worldSpeed = calculateRampedRaceSpeed(this.mph, isRacing, this.raceSpeedRamp);
    this.currentWorldSpeed = worldSpeed;
    if (moving) {
      const len = Math.hypot(moveX, moveZ);
      const nx = moveX / len;
      const nz = moveZ / len;
      this.playerPos.x += nx * worldSpeed * dt;
      this.playerPos.z += nz * worldSpeed * dt;

      const clamped = clampPlayerToPlayableBounds(this.playerPos.x, this.playerPos.z);
      this.playerPos.x = clamped.x;
      this.playerPos.z = clamped.z;

      if (this.shiftLock) {
        this.playerYaw = this.camYaw;
      } else {
        const targetYaw = Math.atan2(-nx, -nz);
        let diff = targetYaw - this.playerYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.playerYaw += diff * (1 - Math.exp(-14 * dt));
      }

      const stepDelta = worldSpeed * dt;
      this.walkDistance += stepDelta;
      if (this.grounded) {
        soundEngine.playFootstep(Math.min(1, worldSpeed / 40));
        if (this.settings.speedTrails && isRacing && worldSpeed > 40 && Math.random() < dt * 14) {
          this.spawnParticles(this.playerPos, shoe.trailColor, 1);
        }
      }
    }

    const groundY = standingTm
      ? standingTm.position.y + standingTm.size.y
      : getGroundHeightAt(this.playerPos.x, this.playerPos.z);
    if (this.grounded) {
      this.coyoteUntil = this.elapsedSec + 0.1;
    }
    if (this.elapsedSec <= this.jumpBufferedUntil && this.elapsedSec <= this.coyoteUntil) {
      this.velY = 13.5;
      this.grounded = false;
      this.jumpBufferedUntil = 0;
      this.coyoteUntil = 0;
      this.squashY = 1.22;
      soundEngine.playJump();
    }

    if (!this.grounded || this.playerPos.y > groundY) {
      this.velY -= 34 * dt;
      this.playerPos.y += this.velY * dt;
      if (this.playerPos.y <= groundY) {
        this.playerPos.y = groundY;
        this.velY = 0;
        this.grounded = true;
        this.squashY = 0.78;
      }
    } else {
      this.playerPos.y = groundY;
    }

    this.squashY = THREE.MathUtils.damp(this.squashY, 1, 14, dt);
    const invXZ = 1 / Math.sqrt(this.squashY);
    this.runner.bodyPivot.scale.set(invXZ, this.squashY, invXZ);

    const strideAmp = moving || standingTm ? 0.85 : 0;
    const swing = Math.sin(this.walkDistance * 1.45) * strideAmp;
    this.runner.leftLeg.rotation.x = swing;
    this.runner.rightLeg.rotation.x = -swing;
    this.runner.leftArm.rotation.x = -swing * 0.85;
    this.runner.rightArm.rotation.x = swing * 0.85;

    this.runner.root.position.copy(this.playerPos);
    this.runner.root.rotation.y = this.playerYaw;
    this.runner.contactShadow.position.y = Math.max(0.02, groundY - this.playerPos.y + 0.025);
    const shadowScale = Math.max(0.45, 1 - (this.playerPos.y - groundY) * 0.12);
    this.runner.contactShadow.scale.setScalar(shadowScale);

    // Blue Highway Sprint Detection & Progressive Milestone Gates (+2, +4, +7 Finish)
    if (
      !this.raceActive &&
      this.playerPos.z <= ARENA_CONSTANTS.raceStartZ &&
      this.playerPos.z > ARENA_CONSTANTS.raceStartZ - 8 &&
      Math.abs(this.playerPos.x) <= 7.5
    ) {
      this.raceActive = true;
      this.raceElapsed = 0;
      this.raceRunWins = 0;
      this.clearedMilestones.clear();
      this.showToast('Blue Highway Sprint Active!');
    }

    if (this.raceActive) {
      this.raceElapsed += dt;

      const winsPassMult = this.ownedGamepassIds.includes('gp-2x-wins') ? 2 : 1;
      const vipBonusWins = this.ownedGamepassIds.includes('gp-vip') ? 2 : 0;

      for (const m of TRACK_MILESTONES) {
        if (this.playerPos.z <= m.z && !this.clearedMilestones.has(m.id)) {
          this.clearedMilestones.add(m.id);
          const reward = (m.winReward + vipBonusWins) * winsPassMult;
          if (m.id !== 'gate-finish') {
            this.wins += reward;
            this.raceRunWins += reward;
            this.spawnParticles(this.playerPos, m.accentColor, 18);
            soundEngine.playUpgradeChime();
            this.showToast(`${m.label} Cleared! +${reward} Wins`);
          } else {
            this.wins += reward;
            this.raceRunWins += reward;
            const clearTime = Number(this.raceElapsed.toFixed(2));
            if (this.bestRaceTime === null || clearTime < this.bestRaceTime) {
              this.bestRaceTime = clearTime;
            }
            this.trauma = 0.55;
            this.spawnParticles(this.playerPos, '#fbbf24', 32);
            this.spawnParticles(this.playerPos, '#38bdf8', 20);
            soundEngine.playRaceFinishFanfare();

            if (this.autoRace) {
              // Reset seamlessly back to start and begin next 26,000-stud lap immediately
              this.playerPos.set(0, 0.06, ARENA_CONSTANTS.raceStartZ + 2.0);
              this.playerYaw = 0;
              this.raceElapsed = 0;
              this.raceSpeedRamp = 0;
              this.currentWorldSpeed = ARENA_CONSTANTS.normalWalkSpeed;
              this.raceRunWins = 0;
              this.clearedMilestones.clear();
              this.raceActive = true;
              this.runner.root.position.copy(this.playerPos);
              this.runner.root.rotation.y = this.playerYaw;
              this.snapPetFollowers();
              if (!this.shiftLock) {
                this.snapChaseCamera();
              }
              this.showToast(`26,000-Stud Lap Cleared in ${clearTime}s! +${reward} Wins — Looping!`);
              this.emitHudSnapshot(true);
            } else {
              this.raceActive = false;
              this.lastFinish = {
                trackName: '26,000-Stud Blue Highway',
                clearTimeSeconds: clearTime,
                winsEarned: this.raceRunWins,
                peakMph: Math.round(this.mph),
              };
              this.setGameState('gameover');
            }
            break;
          }
        }
      }

      if (this.raceActive && !this.autoRace && this.playerPos.z > ARENA_CONSTANTS.raceStartZ + 8) {
        this.raceActive = false;
        this.raceElapsed = 0;
      }
    }

    // Nearby Egg detection & Auto Hatch loop
    let closestEggId: string | null = null;
    if (!this.raceActive && !this.activeTreadmillId) {
      let bestEggDist = ARENA_CONSTANTS.eggUiRadius;
      for (const egg of EGG_STATIONS) {
        const d = Math.hypot(this.playerPos.x - egg.position.x, this.playerPos.z - egg.position.z);
        if (d < bestEggDist) {
          bestEggDist = d;
          closestEggId = egg.id;
        }
      }
    }
    if (closestEggId !== this.nearbyEggId) {
      this.nearbyEggId = closestEggId;
      if (!closestEggId) {
        this.autoHatchEggId = null;
      }
      this.emitHudSnapshot(true);
    }

    if (this.autoHatchEggId && this.autoHatchEggId === this.nearbyEggId) {
      this.autoHatchCooldown -= dt;
      if (this.autoHatchCooldown <= 0) {
        const fast = this.ownedGamepassIds.includes('gp-fast-hatch');
        this.autoHatchCooldown = fast ? 0.42 : 0.85;
        this.hatchEgg(this.autoHatchEggId, 1);
      }
    }

    if (this.toastMessage && this.elapsedSec > this.toastUntil) {
      this.toastMessage = null;
      this.emitHudSnapshot(true);
    }
  }

  private updatePlayCamera(dt: number): void {
    if (this.cameraMode === 'orbit') {
      this.orbitControls.update();
      return;
    }

    const isRacing = this.raceActive || this.playerPos.z <= ARENA_CONSTANTS.raceStartZ;
    const maxRaceSpeed = calculateWorldMoveSpeed(this.mph, true);
    const speedFraction =
      isRacing && maxRaceSpeed > ARENA_CONSTANTS.normalWalkSpeed
        ? Math.max(
            0,
            Math.min(
              1,
              (this.currentWorldSpeed - ARENA_CONSTANTS.normalWalkSpeed) /
                (maxRaceSpeed - ARENA_CONSTANTS.normalWalkSpeed)
            )
          )
        : 0;
    const maxFovBoost = Math.min(18, Math.max(0, (this.mph - 15) * 0.08));
    const targetFov = 60 + maxFovBoost * speedFraction;
    this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 7, dt);
    this.camera.updateProjectionMatrix();

    if (this.shiftLock) {
      const rightX = Math.cos(this.camYaw);
      const rightZ = -Math.sin(this.camYaw);
      const fwdX = -Math.sin(this.camYaw);
      const fwdZ = -Math.cos(this.camYaw);

      const shoulderOffset = 1.65;
      const lookAnchorX = this.playerPos.x + rightX * shoulderOffset;
      const lookAnchorY = this.playerPos.y + 2.35;
      const lookAnchorZ = this.playerPos.z + rightZ * shoulderOffset;

      const dist = 9.5;
      const horiz = dist * Math.cos(this.camPitch);
      _camGoal.set(
        lookAnchorX + Math.sin(this.camYaw) * horiz,
        Math.max(0.8, lookAnchorY + dist * Math.sin(this.camPitch)),
        lookAnchorZ + Math.cos(this.camYaw) * horiz
      );
      const alpha = 1 - Math.exp(-22 * dt);
      this.camera.position.lerp(_camGoal, alpha);

      _lookGoal.set(
        lookAnchorX + fwdX * 14,
        lookAnchorY - Math.sin(this.camPitch) * 7,
        lookAnchorZ + fwdZ * 14
      );
      this.camera.lookAt(_lookGoal);
    } else {
      const forwardX = -Math.sin(this.playerYaw);
      const forwardZ = -Math.cos(this.playerYaw);
      _camGoal.set(
        this.playerPos.x - forwardX * 10.5,
        this.playerPos.y + 5.8,
        this.playerPos.z - forwardZ * 10.5
      );
      const alpha = 1 - Math.exp(-8.5 * dt);
      this.camera.position.lerp(_camGoal, alpha);

      _lookGoal.set(
        this.playerPos.x + forwardX * 6.0,
        this.playerPos.y + 2.1,
        this.playerPos.z + forwardZ * 6.0
      );
      this.camera.lookAt(_lookGoal);
    }

    if (this.trauma > 0.001) {
      const shake = this.trauma * this.trauma * 0.08;
      this.camera.rotation.z += (Math.random() - 0.5) * shake;
      this.camera.rotation.x += (Math.random() - 0.5) * shake;
      this.trauma = Math.max(0, this.trauma - dt * 1.8);
    }
  }

  private updateParticles(dt: number): void {
    let anyChanged = false;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      anyChanged = true;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        _dummyObj.scale.setScalar(0);
        _dummyObj.updateMatrix();
        this.particleMesh.setMatrixAt(i, _dummyObj.matrix);
        continue;
      }
      p.vel.y -= 12 * dt;
      p.pos.addScaledVector(p.vel, dt);
      const t = 1 - p.life / p.maxLife;
      _dummyObj.position.copy(p.pos);
      _dummyObj.rotation.set(p.life * 6, p.life * 4, 0);
      _dummyObj.scale.setScalar(p.scale * t);
      _dummyObj.updateMatrix();
      this.particleMesh.setMatrixAt(i, _dummyObj.matrix);
      this.particleMesh.setColorAt(i, p.color);
    }
    if (anyChanged) {
      this.particleMesh.instanceMatrix.needsUpdate = true;
      if (this.particleMesh.instanceColor) {
        this.particleMesh.instanceColor.needsUpdate = true;
      }
    }
  }

  private emitHudSnapshot(force: boolean): void {
    if (!force && this.elapsedSec - this.lastHudSyncAt < 0.14) return;
    this.lastHudSyncAt = this.elapsedSec;

    const tmObj = this.activeTreadmillId
      ? TREADMILL_STATIONS.find((t) => t.id === this.activeTreadmillId) || null
      : null;
    const distTotal = Math.abs(ARENA_CONSTANTS.raceFinishZ - ARENA_CONSTANTS.raceStartZ);
    const distCovered = Math.max(0, ARENA_CONSTANTS.raceStartZ - this.playerPos.z);
    const raceProgress = this.raceActive ? Math.min(1, Math.max(0, distCovered / distTotal)) : 0;
    const raceStuds = this.raceActive ? Math.min(distTotal, Math.round(distCovered)) : 0;

    this.onHudChange({
      mph: Math.round(this.mph),
      wins: this.wins,
      equippedShoeId: this.equippedShoeId,
      ownedShoeIds: this.ownedShoeIds,
      petCount: this.petCount,
      petBonusMultiplier: this.petBonusMultiplier,
      ownedPets: this.ownedPets,
      discoveredPetVariants: this.discoveredPetVariants,
      autoDeletePetIds: this.autoDeletePetIds,
      nearbyEggId: this.nearbyEggId,
      autoHatchEggId: this.autoHatchEggId,
      maxEquippedPets: this.maxEquippedPets,
      maxPetStorage: this.maxPetStorage,
      partnerCount: this.partnerCount,
      partnerBonusMultiplier: this.partnerBonusMultiplier,
      equippedPartnerId: this.equippedPartnerId,
      ownedPartnerIds: this.ownedPartnerIds,
      ownedGamepassIds: this.ownedGamepassIds,
      activeTreadmillName: tmObj ? tmObj.name : null,
      nearestZone: this.getNearestZone(),
      raceActive: this.raceActive,
      raceTrackLabel: this.raceActive ? '26,000-Stud Blue Highway' : null,
      raceProgress,
      raceStuds,
      raceElapsed: this.raceElapsed,
      bestRaceTime: this.bestRaceTime,
      autoRace: this.autoRace,
      autoTrain: this.autoTrain,
      cameraMode: this.cameraMode,
      shiftLock: this.shiftLock,
      lightingPreset: this.lightingPreset,
      lastFinish: this.lastFinish,
      toastMessage: this.toastMessage,
      settings: this.settings,
    });
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
    this.resizeObserver.disconnect();
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('blur', this.onWindowBlur);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    try {
      if (document.pointerLockElement === this.renderer.domElement) {
        document.exitPointerLock?.();
      }
    } catch {
      // Ignore
    }
    this.disposePetFollowers();
    this.orbitControls.dispose();
    this.textures.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
