import React, { useState } from 'react';
import {
  Camera,
  Crosshair,
  Pause,
  Plus,
  RotateCcw,
  Sparkles,
  Sun,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  EGG_STATIONS,
  PARTNER_STATIONS,
  SHOE_UPGRADES,
  TRACK_MILESTONES,
  TREADMILL_STATIONS,
} from '../map/mapBlueprint';
import { HudSnapshot, LightingPreset } from '../three/SpeedArenaEngine';
import {
  AllyRunnerIcon,
  AutoTrainShoeIcon,
  BoostBoltIcon,
  CheckeredFlagIcon,
  CompanionPupIcon,
  GoldTrophyIcon,
  SpeedSneakerIcon,
  StudioCodeCubeIcon,
  TrackHighwayIcon,
  TreadmillBeltIcon,
} from './GameHudIcons';

interface PlayingHudProps {
  hud: HudSnapshot;
  muted: boolean;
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
  onHatchEgg: (id: string) => void;
  onRecruitPartner: (id: string) => void;
}

type LeftPanelKey = 'belts' | 'pets' | 'track' | 'shoes' | 'allies' | null;

const LIGHTING_LABELS: Record<LightingPreset, string> = {
  day: 'Day',
  sunset: 'Sunset',
  twilight: 'Twilight',
};

export const PlayingHud: React.FC<PlayingHudProps> = ({
  hud,
  muted,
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
  onRecruitPartner,
}) => {
  const [activePanel, setActivePanel] = useState<LeftPanelKey>(null);

  const equippedShoe = SHOE_UPGRADES.find((s) => s.id === hud.equippedShoeId) || SHOE_UPGRADES[0];
  const totalMultiplier = Number(
    (equippedShoe.multiplier * hud.petBonusMultiplier * hud.partnerBonusMultiplier).toFixed(1)
  );
  const totalLapWins = TRACK_MILESTONES.reduce((sum, m) => sum + m.winReward, 0);

  const togglePanel = (key: Exclude<LeftPanelKey, null>) => {
    setActivePanel((prev) => (prev === key ? null : key));
  };

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-2.5 sm:p-4">
      {/* Top-Center Utility Toolbar & Live Race Progress */}
      <div className="flex flex-col items-center gap-2">
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 rounded-xl bg-slate-950/80 border-2 border-slate-950 px-2 py-1 shadow-lg">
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
        </div>

        {hud.raceActive && (
          <div className="flex flex-col items-center rounded-xl bg-slate-950/90 border-2 border-amber-400/70 px-3.5 sm:px-5 py-1.5 shadow-lg min-w-[210px] sm:min-w-[300px]">
            <div className="w-full flex items-center justify-between text-[11px] sm:text-xs font-bold text-slate-100 mb-1 gap-3">
              <span>{hud.raceStuds.toLocaleString()} / 5,200 Studs</span>
              <span className="font-mono-code tabular-nums text-amber-300">{hud.raceElapsed.toFixed(1)}s</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-transform duration-100 origin-left"
                style={{ transform: `scaleX(${Math.max(0.03, hud.raceProgress)})` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Middle Row: Left Arcade Feature Tiles (Pets, Belts, Track, Shoes, Allies, Studio) & Right Speed/Wins Trackers */}
      <div className="flex items-center justify-between gap-2 my-auto">
        {/* LEFT SIDE: Glossy Arcade Icon Tiles (No ! badges, fresh order) + Slide-Out Drawer */}
        <div className="pointer-events-auto flex items-start gap-2.5">
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2" data-testid="left-arcade-menu">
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
                onOpenLuau();
              }}
              className="relative w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-xl p-[2.5px] bg-gradient-to-br from-amber-300 via-rose-400 to-cyan-400 shadow-[0_3px_0_#090e1a] transition-transform active:translate-y-0.5 hover:brightness-105 cursor-pointer"
            >
              <div className="w-full h-full rounded-[9px] bg-gradient-to-b from-sky-300 to-blue-500 flex flex-col items-center justify-center">
                <StudioCodeCubeIcon className="w-8 h-8 sm:w-10 sm:h-10 -mt-1" />
                <span className="font-display font-extrabold text-[11px] sm:text-xs text-amber-300 hud-text-stroke-sm leading-none -mt-0.5">
                  Studio
                </span>
              </div>
            </button>
          </div>

          {/* Left Slide-Out Panel */}
          {activePanel && (
            <div className="fixed left-2.5 top-28 z-20 w-[calc(100vw-20px)] max-w-[290px] sm:static sm:w-72 rounded-2xl bg-slate-950/94 border-2 border-slate-800 p-3 shadow-2xl max-h-[58vh] overflow-y-auto">
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10">
                <h2 className="font-display font-bold text-sm text-sky-300 uppercase tracking-wide">
                  {activePanel === 'belts' && 'Treadmills (12)'}
                  {activePanel === 'pets' && `Pets & Eggs (${hud.petCount})`}
                  {activePanel === 'track' && '5,200-Stud Blue Highway'}
                  {activePanel === 'shoes' && 'Speed Shoes'}
                  {activePanel === 'allies' && `Running Allies (${hud.partnerCount})`}
                </h2>
                <button
                  type="button"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close panel"
                  className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {activePanel === 'belts' && (
                <div className="grid grid-cols-2 gap-1.5">
                  {TREADMILL_STATIONS.map((tm) => {
                    const locked = hud.mph < tm.requiredMph;
                    const active = hud.activeTreadmillName === tm.name;
                    return (
                      <button
                        key={tm.id}
                        type="button"
                        onClick={() => onTrainTreadmill(tm.id)}
                        className={`text-left rounded-lg px-2.5 py-1.5 border transition-colors cursor-pointer ${
                          active
                            ? 'bg-sky-500/20 border-sky-400 text-white'
                            : locked
                              ? 'bg-slate-900/70 border-white/10 text-slate-400'
                              : 'bg-slate-900 hover:bg-slate-800 border-white/15 text-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold truncate">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: tm.accentColor }} />
                          <span className="truncate">{tm.name}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 tabular-nums mt-0.5 truncate">
                          {locked
                            ? `${tm.requiredMph} MPH`
                            : tm.requiredMph === 0
                              ? `STARTER · +${tm.mphPerSecond}/s`
                              : `+${tm.mphPerSecond}/s`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {activePanel === 'pets' && (
                <div className="flex flex-col gap-2">
                  <div className="rounded-lg bg-slate-900 border border-white/10 px-3 py-2 text-xs text-slate-200 flex items-center justify-between">
                    <span>Pet Boost</span>
                    <strong className="text-emerald-400">x{hud.petBonusMultiplier.toFixed(1)}</strong>
                  </div>
                  {EGG_STATIONS.map((egg) => (
                    <button
                      key={egg.id}
                      type="button"
                      onClick={() => onHatchEgg(egg.id)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-white/15 text-left text-xs text-slate-100 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        {egg.name}
                      </span>
                      <span className="text-amber-300 font-bold tabular-nums">
                        {egg.winCost}W · +{Math.round(egg.petBonusMph * 100)}%
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {activePanel === 'shoes' && (
                <div className="flex flex-col gap-1.5">
                  {SHOE_UPGRADES.map((shoe) => {
                    const owned = hud.ownedShoeIds.includes(shoe.id);
                    const equipped = hud.equippedShoeId === shoe.id;
                    return (
                      <button
                        key={shoe.id}
                        type="button"
                        onClick={() => onSelectShoe(shoe.id)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 border text-xs cursor-pointer ${
                          equipped
                            ? 'bg-emerald-500/20 border-emerald-400 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 border-white/15 text-slate-100'
                        }`}
                      >
                        <span className="font-semibold">{shoe.name}</span>
                        <span className="text-sky-300 font-bold tabular-nums">
                          {equipped ? `Equipped · x${shoe.multiplier}` : owned ? `Equip · x${shoe.multiplier}` : `${shoe.winCost}W · x${shoe.multiplier}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {activePanel === 'allies' && (
                <div className="flex flex-col gap-2">
                  <div className="rounded-lg bg-slate-900 border border-white/10 px-3 py-2 text-xs text-slate-200 flex items-center justify-between">
                    <span>Ally Boost</span>
                    <strong className="text-rose-400">x{hud.partnerBonusMultiplier.toFixed(1)}</strong>
                  </div>
                  {PARTNER_STATIONS.map((partner) => (
                    <button
                      key={partner.id}
                      type="button"
                      onClick={() => onRecruitPartner(partner.id)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-white/15 text-left text-xs text-slate-100 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Users className="w-3.5 h-3.5 text-rose-400" />
                        {partner.name}
                      </span>
                      <span className="text-amber-300 font-bold tabular-nums">
                        {partner.winCost}W · x{partner.bonusMultiplier}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {activePanel === 'track' && (
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => onStartRace()}
                    className="rounded-lg px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center justify-between cursor-pointer"
                  >
                    <span>Manual Sprint (5,200 Studs)</span>
                    <span className="text-amber-300">+{totalLapWins}W</span>
                  </button>
                  <div className="grid grid-cols-2 gap-1">
                    {TRACK_MILESTONES.map((m) => (
                      <div
                        key={m.id}
                        className="rounded-md bg-slate-900 border border-white/10 px-2 py-1 flex items-center justify-between text-[11px]"
                      >
                        <span className="text-slate-300 truncate">{m.label}</span>
                        <span className="font-bold text-amber-300 tabular-nums">+{m.winReward}W</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT SIDE: Speed & Wins Trackers + Multiplier + Auto Race & Auto Train */}
        <div className="pointer-events-auto flex flex-col items-end gap-1.5 sm:gap-2" data-testid="right-tracker-stack">
          {/* Speed (MPH) Tracker Pill */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 w-[138px] sm:w-[214px] rounded-xl bg-white border-[2.5px] border-slate-950 px-1.5 py-1 shadow-[0_3px_0_#090e1a]">
            <button
              type="button"
              tabIndex={-1}
              onClick={() => togglePanel('belts')}
              aria-label="Open Treadmills"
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
              onClick={() => togglePanel('track')}
              aria-label="Open Track Milestones"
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
              aria-label="Open Pets & Boosts"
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

      {/* Bottom Center: Toast & Contextual E Interaction Prompt */}
      <div className="flex flex-col items-center gap-2">
        {hud.toastMessage && (
          <div className="rounded-xl bg-slate-950/92 border-2 border-sky-400/50 px-4 py-1.5 text-xs font-semibold text-slate-100 shadow-lg">
            {hud.toastMessage}
          </div>
        )}

        {!hud.activeTreadmillName && hud.nearestZone && (
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onInteract();
            }}
            className="pointer-events-auto inline-flex items-center gap-3 rounded-xl bg-amber-400 hover:bg-amber-300 border-2 border-slate-950 text-slate-950 px-4 py-2 text-xs md:text-sm font-bold shadow-[0_3px_0_#090e1a] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="px-1.5 py-0.5 rounded bg-slate-950 text-amber-300 font-mono-code text-xs">E</span>
            <span>{hud.nearestZone.label}</span>
            <span className="text-slate-800 font-medium hidden sm:inline">· {hud.nearestZone.sublabel}</span>
          </button>
        )}
      </div>
    </div>
  );
};
