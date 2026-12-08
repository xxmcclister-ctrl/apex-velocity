import React from 'react';
import {
  Camera,
  Crosshair,
  Pause,
  Plus,
  RotateCcw,
  Settings,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SHOE_UPGRADES } from '../map/mapBlueprint';
import { GameSettings, HudSnapshot, LightingPreset } from '../three/SpeedArenaEngine';
import { CenterModalsContent, CenterPanelKey } from './CenterModalsContent';
import { FloatingEggHatchOverlay } from './FloatingEggHatchOverlay';
import { SettingsModal } from './SettingsModal';
import {
  AllyRunnerIcon,
  AutoTrainShoeIcon,
  BoostBoltIcon,
  CheckeredFlagIcon,
  CompanionPupIcon,
  CrownVipIcon,
  GoldTrophyIcon,
  IndexBookIcon,
  ShopBasketIcon,
  SpeedSneakerIcon,
  StudioCodeCubeIcon,
  TrackHighwayIcon,
  TreadmillBeltIcon,
} from './GameHudIcons';
import { RaceTrackProgressBar } from './RaceTrackProgressBar';

interface PlayingHudProps {
  hud: HudSnapshot;
  muted: boolean;
  activePanel: CenterPanelKey;
  onChangeActivePanel: (panel: CenterPanelKey) => void;
  eggOverlayRef: React.RefObject<HTMLDivElement | null>;
  onToggleMute: () => void;
  onPause: () => void;
  onToggleCamera: () => void;
  onToggleShiftLock: () => void;
  onCycleLighting: () => void;
  onRespawn: () => void;
  onOpenLuau: () => void;
  onInteract: () => void;
  onTrainTreadmill: (id: string) => void;
  onStartRace: () => void;
  onToggleAutoRace: () => void;
  onToggleAutoTrain: () => void;
  onSelectShoe: (id: string) => void;
  onHatchEgg: (id: string, count?: number) => void;
  onToggleAutoHatch: (id: string) => void;
  onToggleAutoDeletePet: (catalogId: string) => void;
  onToggleEquipPet: (petId: string) => void;
  onEquipBestPets: () => void;
  onUnequipAllPets: () => void;
  onToggleLockPet: (petId: string) => void;
  onDeletePet: (petId: string) => void;
  onUpgradePetSlots: () => void;
  onUpgradePetStorage: () => void;
  onRecruitPartner: (id: string) => void;
  onBuyGamepass: (passId: string) => void;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onSelectLighting: (preset: LightingPreset) => void;
}

const LIGHTING_LABELS: Record<LightingPreset, string> = {
  day: 'Day',
  sunset: 'Sunset',
  twilight: 'Twilight',
};

export const PlayingHud: React.FC<PlayingHudProps> = ({
  hud,
  muted,
  activePanel,
  onChangeActivePanel,
  eggOverlayRef,
  onToggleMute,
  onPause,
  onToggleCamera,
  onToggleShiftLock,
  onCycleLighting,
  onRespawn,
  onOpenLuau,
  onInteract,
  onTrainTreadmill,
  onStartRace,
  onToggleAutoRace,
  onToggleAutoTrain,
  onSelectShoe,
  onHatchEgg,
  onToggleAutoHatch,
  onToggleAutoDeletePet,
  onToggleEquipPet,
  onEquipBestPets,
  onUnequipAllPets,
  onToggleLockPet,
  onDeletePet,
  onUpgradePetSlots,
  onUpgradePetStorage,
  onRecruitPartner,
  onBuyGamepass,
  onUpdateSettings,
  onSelectLighting,
}) => {
  const equippedShoe = SHOE_UPGRADES.find((s) => s.id === hud.equippedShoeId) || SHOE_UPGRADES[0];
  const speedPassMult = hud.ownedGamepassIds.includes('gp-2x-speed') ? 2 : 1;
  const vipSpeedMult = hud.ownedGamepassIds.includes('gp-vip') ? 1.5 : 1;
  const hasVip = hud.ownedGamepassIds.includes('gp-vip');

  const totalMultiplier = Number(
    (
      equippedShoe.multiplier *
      hud.petBonusMultiplier *
      hud.partnerBonusMultiplier *
      speedPassMult *
      vipSpeedMult
    ).toFixed(1)
  );

  const togglePanel = (key: Exclude<CenterPanelKey, null>) => {
    onChangeActivePanel(activePanel === key ? null : key);
  };

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-2.5 sm:p-4">
      {/* Top-Center Utility Toolbar */}
      <div className="flex flex-col items-center gap-2">
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 rounded-xl bg-slate-950/85 border-[2.5px] border-slate-950 px-2 py-1 shadow-[0_3px_0_#090e1a]">
          <button
            type="button"
            tabIndex={-1}
            data-testid="shift-lock-btn"
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleShiftLock();
            }}
            aria-label={`Toggle Shift Lock, currently ${hud.shiftLock ? 'on' : 'off'}`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              hud.shiftLock ? 'bg-sky-400 text-slate-950' : 'text-slate-100 hover:bg-slate-800'
            }`}
          >
            <Crosshair className={`w-3.5 h-3.5 ${hud.shiftLock ? 'text-slate-950' : 'text-sky-400'}`} />
            <span className="hidden sm:inline">{hud.shiftLock ? 'Shift Lock: ON' : 'Shift Lock'}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleCamera();
            }}
            aria-label={`Switch camera mode, currently ${hud.cameraMode}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Camera className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden md:inline">{hud.cameraMode === 'play' ? 'Chase Cam [V]' : 'Orbit Cam [V]'}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onCycleLighting();
            }}
            aria-label={`Cycle lighting preset, currently ${LIGHTING_LABELS[hud.lightingPreset]}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>{LIGHTING_LABELS[hud.lightingPreset]}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onRespawn();
            }}
            aria-label="Respawn at Hub [R]"
            title="Respawn at Hub [R]"
            className="p-1.5 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            aria-label={muted ? 'Unmute Audio [M]' : 'Mute Audio [M]'}
            title={muted ? 'Unmute Audio [M]' : 'Mute Audio [M]'}
            className="p-1.5 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onPause();
            }}
            aria-label="Pause [P]"
            title="Pause [P]"
            className="p-1.5 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Pause className="w-4 h-4" />
          </button>

          {hasVip && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gradient-to-b from-amber-300 to-orange-500 border-2 border-slate-950 font-display font-extrabold text-[11px] text-white hud-text-stroke-sm">
              <CrownVipIcon className="w-3.5 h-3.5" />
              VIP
            </span>
          )}
        </div>
      </div>

      {/* Top-Right Small Settings Button */}
      <button
        type="button"
        tabIndex={-1}
        data-testid="settings-btn"
        aria-label="Open Settings"
        title="Settings"
        onClick={(e) => {
          e.currentTarget.blur();
          togglePanel('settings');
        }}
        className={`fixed top-2.5 right-2.5 sm:top-4 sm:right-4 z-20 pointer-events-auto w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center cursor-pointer transition-transform active:translate-y-0.5 ${
          activePanel === 'settings'
            ? 'bg-sky-400 text-slate-950 ring-2 ring-white'
            : 'bg-slate-900/90 hover:bg-slate-800 text-slate-100'
        }`}
      >
        <Settings className="w-5 h-5" />
      </button>

      {/* Middle Row: Left Arcade Feature Tiles & Right Speed/Wins Trackers */}
      <div className="flex items-center justify-between gap-2 my-auto">
        {/* LEFT SIDE: Glossy Arcade Icon Tiles (No ! badges) */}
        <div className="pointer-events-auto grid grid-cols-2 gap-1.5 sm:gap-2" data-testid="left-arcade-menu">
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              togglePanel('pets');
            }}
            className={`relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] flex flex-col items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer bg-gradient-to-b from-cyan-300 to-sky-500 ${
              activePanel === 'pets' ? 'ring-2 ring-white scale-[1.03]' : 'hover:brightness-105'
            }`}
          >
            <CompanionPupIcon className="w-8 h-8 sm:w-10 sm:h-10 -mt-1" />
            <span className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none -mt-0.5">
              Pets
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              togglePanel('shop');
            }}
            className={`relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl p-[2.5px] bg-gradient-to-br from-rose-400 via-amber-300 to-cyan-400 shadow-[0_3px_0_#090e1a] transition-transform active:translate-y-0.5 cursor-pointer ${
              activePanel === 'shop' ? 'ring-2 ring-white scale-[1.03]' : 'hover:brightness-105'
            }`}
          >
            <div className="w-full h-full rounded-[9px] bg-gradient-to-b from-sky-300 to-cyan-500 flex flex-col items-center justify-center">
              <ShopBasketIcon className="w-8 h-8 sm:w-10 sm:h-10 -mt-1" />
              <span className="font-display font-extrabold text-[11px] sm:text-xs text-amber-200 hud-text-stroke-sm leading-none -mt-0.5">
                Shop
              </span>
            </div>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              togglePanel('belts');
            }}
            className={`relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] flex flex-col items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer bg-gradient-to-b from-sky-300 to-blue-500 ${
              activePanel === 'belts' ? 'ring-2 ring-white scale-[1.03]' : 'hover:brightness-105'
            }`}
          >
            <TreadmillBeltIcon className="w-8 h-8 sm:w-10 sm:h-10 -mt-1" />
            <span className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none -mt-0.5">
              Belts
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              togglePanel('shoes');
            }}
            className={`relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] flex flex-col items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer bg-gradient-to-b from-indigo-300 to-sky-500 ${
              activePanel === 'shoes' ? 'ring-2 ring-white scale-[1.03]' : 'hover:brightness-105'
            }`}
          >
            <SpeedSneakerIcon className="w-8 h-8 sm:w-10 sm:h-10 -mt-1" />
            <span className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none -mt-0.5">
              Shoes
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              togglePanel('allies');
            }}
            className={`relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] flex flex-col items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer bg-gradient-to-b from-cyan-300 to-indigo-500 ${
              activePanel === 'allies' ? 'ring-2 ring-white scale-[1.03]' : 'hover:brightness-105'
            }`}
          >
            <AllyRunnerIcon className="w-8 h-8 sm:w-10 sm:h-10 -mt-1" />
            <span className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none -mt-0.5">
              Allies
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              togglePanel('track');
            }}
            className={`relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] flex flex-col items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer bg-gradient-to-b from-teal-300 to-cyan-600 ${
              activePanel === 'track' ? 'ring-2 ring-white scale-[1.03]' : 'hover:brightness-105'
            }`}
          >
            <TrackHighwayIcon className="w-8 h-8 sm:w-10 sm:h-10 -mt-1" />
            <span className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none -mt-0.5">
              Track
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              togglePanel('index');
            }}
            className={`relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] flex flex-col items-center justify-center transition-transform active:translate-y-0.5 cursor-pointer bg-gradient-to-b from-fuchsia-300 to-purple-600 ${
              activePanel === 'index' ? 'ring-2 ring-white scale-[1.03]' : 'hover:brightness-105'
            }`}
          >
            <IndexBookIcon className="w-8 h-8 sm:w-9 sm:h-9 -mt-0.5" />
            <span className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none">
              Index
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onChangeActivePanel(null);
              onOpenLuau();
            }}
            className="relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl p-[2.5px] bg-gradient-to-r from-amber-300 via-rose-400 to-cyan-400 shadow-[0_3px_0_#090e1a] transition-transform active:translate-y-0.5 hover:brightness-105 cursor-pointer"
          >
            <div className="w-full h-full rounded-[9px] bg-gradient-to-b from-sky-300 to-blue-500 flex flex-col items-center justify-center">
              <StudioCodeCubeIcon className="w-7 h-7 sm:w-8 sm:h-8 -mt-0.5" />
              <span className="font-display font-extrabold text-[11px] sm:text-xs text-amber-200 hud-text-stroke-sm leading-none">
                Studio
              </span>
            </div>
          </button>
        </div>

        {/* RIGHT SIDE: Speed & Wins Trackers + Multiplier + Auto Race & Auto Train */}
        <div className="pointer-events-auto flex flex-col items-end gap-1.5 sm:gap-2" data-testid="right-tracker-stack">
          {/* Speed (MPH) Tracker Pill */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 w-[138px] sm:w-[214px] rounded-xl bg-white border-[2.5px] border-slate-950 px-1.5 py-1 shadow-[0_3px_0_#090e1a]">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => togglePanel('belts')}
              aria-label="Open Belts"
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-lime-500 hover:bg-lime-400 border-2 border-slate-950 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[3]" />
            </button>
            <div className="flex items-baseline gap-0.5 sm:gap-1 min-w-0">
              <span
                data-testid="hud-mph"
                className="font-display font-extrabold text-sm sm:text-xl text-sky-500 hud-text-stroke-sm tabular-nums truncate"
              >
                {hud.mph.toLocaleString()}
              </span>
              <span className="font-display font-bold text-[9px] sm:text-xs text-slate-900">MPH</span>
            </div>
            <SpeedSneakerIcon className="w-5 h-5 sm:w-8 sm:h-8 shrink-0" />
          </div>

          {/* Wins Tracker Pill */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 w-[138px] sm:w-[214px] rounded-xl bg-white border-[2.5px] border-slate-950 px-1.5 py-1 shadow-[0_3px_0_#090e1a]">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => togglePanel('shop')}
              aria-label="Open Shop"
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-lime-500 hover:bg-lime-400 border-2 border-slate-950 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[3]" />
            </button>
            <div className="flex items-baseline gap-0.5 sm:gap-1 min-w-0">
              <span
                data-testid="hud-wins"
                className="font-display font-extrabold text-sm sm:text-xl text-amber-400 hud-text-stroke-sm tabular-nums truncate"
              >
                {hud.wins.toLocaleString()}
              </span>
              <span className="font-display font-bold text-[9px] sm:text-xs text-slate-900">Wins</span>
            </div>
            <GoldTrophyIcon className="w-5 h-5 sm:w-7 sm:h-7 shrink-0" />
          </div>

          {/* Combined Boost Pill */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 w-[138px] sm:w-[214px] rounded-xl bg-white border-[2.5px] border-slate-950 px-1.5 py-1 shadow-[0_3px_0_#090e1a]">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => togglePanel('pets')}
              aria-label="Open Pets"
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-lime-500 hover:bg-lime-400 border-2 border-slate-950 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[3]" />
            </button>
            <div className="flex items-baseline gap-0.5 sm:gap-1 min-w-0">
              <span className="font-display font-extrabold text-xs sm:text-lg text-emerald-500 hud-text-stroke-sm tabular-nums">
                x{totalMultiplier}
              </span>
              <span className="font-display font-bold text-[9px] sm:text-xs text-slate-900">Boost</span>
            </div>
            <BoostBoltIcon className="w-5 h-5 sm:w-7 sm:h-7 shrink-0" />
          </div>

          {/* AUTO RACE Pill Button */}
          <button
            type="button"
            tabIndex={-1}
            data-testid="auto-race-btn"
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleAutoRace();
            }}
            aria-label={`Toggle Auto Race, currently ${hud.autoRace ? 'on' : 'off'}`}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 w-[138px] sm:w-[214px] rounded-xl border-[2.5px] border-slate-950 px-2 sm:px-3 py-1.5 shadow-[0_3px_0_#090e1a] transition-transform active:translate-y-0.5 cursor-pointer ${
              hud.autoRace ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-rose-500 hover:bg-rose-400'
            }`}
          >
            <CheckeredFlagIcon className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
            <span className="font-display font-extrabold text-[11px] sm:text-base text-white hud-text-stroke-sm tracking-wide">
              {hud.autoRace ? 'AUTO RACE: ON' : 'AUTO RACE'}
            </span>
          </button>

          {/* AUTO TRAIN Pill Button */}
          <button
            type="button"
            tabIndex={-1}
            data-testid="auto-train-btn"
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleAutoTrain();
            }}
            aria-label={`Toggle Auto Train, currently ${hud.autoTrain ? 'on' : 'off'}`}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 w-[138px] sm:w-[214px] rounded-xl border-[2.5px] border-slate-950 px-2 sm:px-3 py-1.5 shadow-[0_3px_0_#090e1a] transition-transform active:translate-y-0.5 cursor-pointer ${
              hud.autoTrain ? 'bg-sky-400 hover:bg-sky-300' : 'bg-lime-400 hover:bg-lime-300'
            }`}
          >
            <AutoTrainShoeIcon className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
            <span className="font-display font-extrabold text-[11px] sm:text-base text-white hud-text-stroke-sm tracking-wide">
              {hud.autoTrain ? 'AUTO TRAIN: ON' : 'AUTO TRAIN'}
            </span>
          </button>
        </div>
      </div>

      {/* Floating Egg Hatching UI hovering above nearby 3D Egg */}
      {!activePanel && (
        <FloatingEggHatchOverlay
          hud={hud}
          overlayRef={eggOverlayRef}
          onHatchEgg={onHatchEgg}
          onToggleAutoHatch={onToggleAutoHatch}
          onToggleAutoDeletePet={onToggleAutoDeletePet}
          onBuyGamepass={onBuyGamepass}
        />
      )}

      {/* Centered White Diamond-Patterned Simulator Modals */}
      <CenterModalsContent
        activePanel={activePanel === 'settings' ? null : activePanel}
        hud={hud}
        onClose={() => onChangeActivePanel(null)}
        onTrainTreadmill={onTrainTreadmill}
        onStartRace={onStartRace}
        onToggleAutoRace={onToggleAutoRace}
        onToggleAutoTrain={onToggleAutoTrain}
        onSelectShoe={onSelectShoe}
        onHatchEgg={(id) => onHatchEgg(id, 1)}
        onToggleEquipPet={onToggleEquipPet}
        onEquipBestPets={onEquipBestPets}
        onUnequipAllPets={onUnequipAllPets}
        onToggleLockPet={onToggleLockPet}
        onDeletePet={onDeletePet}
        onUpgradePetSlots={onUpgradePetSlots}
        onUpgradePetStorage={onUpgradePetStorage}
        onRecruitPartner={onRecruitPartner}
        onBuyGamepass={onBuyGamepass}
      />

      {/* Dark Settings Modal */}
      <SettingsModal
        open={activePanel === 'settings'}
        settings={hud.settings}
        lightingPreset={hud.lightingPreset}
        onClose={() => onChangeActivePanel(null)}
        onUpdateSettings={onUpdateSettings}
        onSelectLighting={onSelectLighting}
      />

      {/* Roblox Shift Lock Center Reticle */}
      {hud.shiftLock && (
        <div
          data-testid="shift-lock-reticle"
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
        >
          <div className="w-6 h-6 rounded-full border-2 border-white/85 flex items-center justify-center shadow">
            <div className="w-1.5 h-1.5 rounded-full bg-sky-300" />
          </div>
        </div>
      )}

      {/* Bottom Center: Toast, Contextual E Interaction Prompt & Segmented Track Progress Bar */}
      <div className="flex flex-col items-center gap-2">
        {hud.toastMessage && (
          <div className="rounded-xl bg-white border-[2.5px] border-slate-950 px-4 py-1.5 text-xs font-display font-extrabold text-slate-900 shadow-[0_3px_0_#090e1a]">
            {hud.toastMessage}
          </div>
        )}

        {!hud.activeTreadmillName && !hud.raceActive && !hud.nearbyEggId && hud.nearestZone && (
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onInteract();
            }}
            className="pointer-events-auto inline-flex items-center gap-3 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 hover:brightness-105 border-[2.5px] border-slate-950 text-slate-950 px-4 py-2 text-xs md:text-sm font-bold shadow-[0_3px_0_#090e1a] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="px-1.5 py-0.5 rounded bg-slate-950 text-amber-300 font-mono-code text-xs">E</span>
            <span>{hud.nearestZone.label}</span>
            <span className="text-slate-900 font-semibold hidden sm:inline">· {hud.nearestZone.sublabel}</span>
          </button>
        )}

        {hud.raceActive && (
          <RaceTrackProgressBar
            raceProgress={hud.raceProgress}
            raceStuds={hud.raceStuds}
            raceElapsed={hud.raceElapsed}
          />
        )}
      </div>
    </div>
  );
};
