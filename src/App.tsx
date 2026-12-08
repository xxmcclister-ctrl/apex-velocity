import { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { LuauStudioModal } from './components/LuauStudioModal';
import { PlayingHud } from './components/PlayingHud';
import { StatusModals } from './components/StatusModals';
import { TitleOverlay } from './components/TitleOverlay';
import {
  GameModeState,
  HudSnapshot,
  LightingPreset,
  SpeedArenaEngine,
} from './three/SpeedArenaEngine';

const INITIAL_HUD: HudSnapshot = {
  mph: 12,
  wins: 0,
  equippedShoeId: 'shoe-starter',
  ownedShoeIds: ['shoe-starter'],
  petCount: 0,
  petBonusMultiplier: 1,
  ownedPets: [],
  maxEquippedPets: 3,
  maxPetStorage: 50,
  partnerCount: 0,
  partnerBonusMultiplier: 1,
  equippedPartnerId: null,
  ownedPartnerIds: [],
  ownedGamepassIds: [],
  activeTreadmillName: null,
  nearestZone: null,
  raceActive: false,
  raceTrackLabel: null,
  raceProgress: 0,
  raceStuds: 0,
  raceElapsed: 0,
  bestRaceTime: null,
  autoRace: false,
  autoTrain: false,
  cameraMode: 'play',
  shiftLock: false,
  lightingPreset: 'day',
  lastFinish: null,
  toastMessage: null,
};

const LIGHTING_ORDER: LightingPreset[] = ['day', 'sunset', 'twilight'];

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<SpeedArenaEngine | null>(null);

  const [gameState, setGameState] = useState<GameModeState>('title');
  const [hud, setHud] = useState<HudSnapshot>(INITIAL_HUD);
  const [muted, setMuted] = useState(false);
  const [luauOpen, setLuauOpen] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const engine = new SpeedArenaEngine(
      container,
      (snapshot) => setHud(snapshot),
      (nextState) => setGameState(nextState)
    );
    engineRef.current = engine;

    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      engine.startPlay();
    }

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.code === 'KeyM') {
        toggleMute();
      } else if (e.code === 'KeyL') {
        setLuauOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [toggleMute]);

  const handleStart = () => {
    engineRef.current?.startPlay();
  };

  const handleCycleLighting = () => {
    const idx = LIGHTING_ORDER.indexOf(hud.lightingPreset);
    const next = LIGHTING_ORDER[(idx + 1) % LIGHTING_ORDER.length];
    engineRef.current?.setLightingPreset(next);
  };

  const handleContinueFromFinish = () => {
    engineRef.current?.respawnAtHub();
    engineRef.current?.setGameState('playing');
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-slate-950">
      {/* Dedicated isolated WebGL mount node */}
      <div
        ref={mountRef}
        data-testid="arena-canvas-container"
        className="absolute inset-0 w-full h-full"
      />

      {gameState === 'title' && (
        <TitleOverlay onStart={handleStart} onOpenLuau={() => setLuauOpen(true)} />
      )}

      {gameState === 'playing' && (
        <PlayingHud
          hud={hud}
          muted={muted}
          onToggleMute={toggleMute}
          onPause={() => engineRef.current?.setGameState('paused')}
          onToggleCamera={() => engineRef.current?.toggleCameraMode()}
          onToggleShiftLock={() => engineRef.current?.toggleShiftLock()}
          onCycleLighting={handleCycleLighting}
          onRespawn={() => engineRef.current?.respawnAtHub()}
          onOpenLuau={() => setLuauOpen(true)}
          onInteract={() => engineRef.current?.interactWithNearest()}
          onTrainTreadmill={(id) => engineRef.current?.teleportAndTrain(id)}
          onStartRace={() => engineRef.current?.startSprintRace()}
          onToggleAutoRace={() => engineRef.current?.toggleAutoRace()}
          onToggleAutoTrain={() => engineRef.current?.toggleAutoTrain()}
          onSelectShoe={(id) => engineRef.current?.selectOrBuyShoe(id)}
          onHatchEgg={(id) => engineRef.current?.hatchEgg(id)}
          onToggleEquipPet={(petId) => engineRef.current?.toggleEquipPet(petId)}
          onEquipBestPets={() => engineRef.current?.equipBestPets()}
          onUnequipAllPets={() => engineRef.current?.unequipAllPets()}
          onToggleLockPet={(petId) => engineRef.current?.toggleLockPet(petId)}
          onDeletePet={(petId) => engineRef.current?.deletePet(petId)}
          onUpgradePetSlots={() => engineRef.current?.upgradePetEquipSlots()}
          onUpgradePetStorage={() => engineRef.current?.upgradePetStorage()}
          onRecruitPartner={(id) => engineRef.current?.recruitPartner(id)}
          onBuyGamepass={(passId) => engineRef.current?.buyGamepass(passId)}
        />
      )}

      <StatusModals
        gameState={gameState}
        lastFinish={hud.lastFinish}
        bestTime={hud.bestRaceTime}
        onResume={() => engineRef.current?.setGameState('playing')}
        onRespawn={() => {
          engineRef.current?.respawnAtHub();
          engineRef.current?.setGameState('playing');
        }}
        onReturnToTitle={() => {
          engineRef.current?.respawnAtHub();
          engineRef.current?.setGameState('title');
        }}
        onContinueTraining={handleContinueFromFinish}
      />

      <LuauStudioModal open={luauOpen} onClose={() => setLuauOpen(false)} />
    </main>
  );
}
