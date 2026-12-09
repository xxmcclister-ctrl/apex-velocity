import React from 'react';
import { Check, X } from 'lucide-react';
import {
  EGG_STATIONS,
  GAMEPASS_CATALOG,
  GamepassItem,
  PET_CATALOG,
  PetRarity,
} from '../map/mapBlueprint';
import { HudSnapshot } from '../three/SpeedArenaEngine';
import {
  CloverLuckIcon,
  FastHatchEggIcon,
  GoldTrophyIcon,
  PetCritterSprite,
  RainbowMagicEggIcon,
  RobuxIcon,
  SecretSilhouetteIcon,
  SixHatchIcon,
  TrashBinIcon,
} from './GameHudIcons';

interface FloatingEggHatchOverlayProps {
  hud: HudSnapshot;
  overlayRef: React.RefObject<HTMLDivElement | null>;
  onHatchEgg: (eggId: string, count?: number) => void;
  onToggleAutoHatch: (eggId: string) => void;
  onToggleAutoDeletePet: (catalogId: string) => void;
  onBuyGamepass: (passId: string) => void;
}

const LEFT_PASS_IDS = ['gp-lucky', 'gp-ultra-lucky', 'gp-secret-hunter'];
const RIGHT_PASS_IDS = ['gp-fast-hatch', 'gp-six-hatch', 'gp-magic-eggs'];

const RARITY_CARD_BG: Record<PetRarity, string> = {
  Common: 'from-sky-400 to-blue-600',
  Rare: 'from-lime-400 to-green-600',
  Epic: 'from-fuchsia-400 to-purple-700',
  Legendary: 'from-yellow-300 to-amber-500',
  Mythic: 'from-violet-400 to-purple-700',
  Exotic: 'from-rose-400 to-red-600',
  Secret: 'from-rose-500 to-red-700',
};

const RARITY_PCT_COLOR: Record<PetRarity, string> = {
  Common: 'text-sky-200',
  Rare: 'text-lime-200',
  Epic: 'text-fuchsia-200',
  Legendary: 'text-yellow-200',
  Mythic: 'text-violet-200',
  Exotic: 'text-rose-200',
  Secret: 'text-rose-300',
};

function renderCirclePassIcon(iconType: GamepassItem['iconType']) {
  switch (iconType) {
    case 'lucky':
      return <CloverLuckIcon color="#4ade80" className="w-9 h-9 sm:w-10 sm:h-10" />;
    case 'ultra-lucky':
      return <CloverLuckIcon color="#e879f9" className="w-9 h-9 sm:w-10 sm:h-10" />;
    case 'secret-hunter':
      return <SecretSilhouetteIcon className="w-9 h-9 sm:w-10 sm:h-10" />;
    case 'fast-hatch':
      return <FastHatchEggIcon className="w-9 h-9 sm:w-10 sm:h-10" />;
    case 'six-hatch':
      return <SixHatchIcon className="w-9 h-9 sm:w-10 sm:h-10" />;
    case 'magic':
      return <RainbowMagicEggIcon className="w-9 h-9 sm:w-10 sm:h-10" />;
    default:
      return null;
  }
}

export const FloatingEggHatchOverlay: React.FC<FloatingEggHatchOverlayProps> = ({
  hud,
  overlayRef,
  onHatchEgg,
  onToggleAutoHatch,
  onToggleAutoDeletePet,
  onBuyGamepass,
}) => {
  if (!hud.nearbyEggId) return null;
  const egg = EGG_STATIONS.find((e) => e.id === hud.nearbyEggId);
  if (!egg) return null;

  const hasSixHatch = hud.ownedGamepassIds.includes('gp-six-hatch');
  const multiCount = hasSixHatch ? 6 : 3;
  const isAutoHatching = hud.autoHatchEggId === egg.id;

  const leftPasses = LEFT_PASS_IDS.map((id) => GAMEPASS_CATALOG.find((g) => g.id === id)).filter(
    (g): g is GamepassItem => Boolean(g)
  );
  const rightPasses = RIGHT_PASS_IDS.map((id) => GAMEPASS_CATALOG.find((g) => g.id === id)).filter(
    (g): g is GamepassItem => Boolean(g)
  );

  const renderFloatingPass = (pass: GamepassItem, showLeftBang: boolean) => {
    const owned = hud.ownedGamepassIds.includes(pass.id);
    return (
      <button
        key={pass.id}
        type="button"
        tabIndex={-1}
        onClick={(e) => {
          e.currentTarget.blur();
          onBuyGamepass(pass.id);
        }}
        title={`${pass.name}: ${pass.description}`}
        className="group relative flex flex-col items-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
      >
        <span className="font-display font-extrabold text-[10px] sm:text-[11px] text-white hud-text-stroke-sm leading-none mb-0.5 whitespace-nowrap">
          {pass.name}
        </span>

        <div className="relative flex items-center">
          {showLeftBang && !owned && (
            <span className="absolute -left-2.5 z-10 w-4 h-5 rounded bg-sky-400 border-2 border-slate-950 font-display font-extrabold text-[10px] text-white hud-text-stroke-sm flex items-center justify-center shadow-[0_2px_0_#090e1a]">
              !
            </span>
          )}

          <div
            className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b ${pass.gradient} flex items-center justify-center overflow-hidden ${
              owned ? 'ring-2 ring-lime-300' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'repeating-conic-gradient(from 0deg, #ffffff 0deg 15deg, transparent 15deg 30deg)',
              }}
            />
            <div className="relative z-10">{renderCirclePassIcon(pass.iconType)}</div>
            {owned && (
              <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-lime-500 border-2 border-slate-950 flex items-center justify-center z-20">
                <Check className="w-3 h-3 text-white stroke-[4]" />
              </span>
            )}
          </div>
        </div>

        <div className="-mt-1.5 relative z-10 inline-flex items-center gap-0.5 rounded-full bg-slate-950/90 border-[2px] border-slate-950 px-1.5 py-0.5">
          {owned ? (
            <span className="font-display font-extrabold text-[10px] text-lime-300 leading-none">
              Owned
            </span>
          ) : (
            <>
              <RobuxIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="font-display font-extrabold text-[10px] sm:text-[11px] text-white hud-text-stroke-sm leading-none tabular-nums">
                {pass.robuxCost.toLocaleString()}
              </span>
            </>
          )}
        </div>
      </button>
    );
  };

  return (
    <div
      ref={overlayRef}
      data-testid="floating-egg-ui"
      className="fixed left-0 top-0 z-30 pointer-events-none select-none will-change-transform"
      style={{ transform: 'translate3d(-9999px, -9999px, 0)' }}
    >
      <div className="relative flex flex-col items-center pointer-events-auto">
        {/* Main Square Egg Box + Left/Right Floating Gamepasses */}
        <div className="relative flex items-center">
          {/* Left Floating Gamepasses */}
          <div className="absolute right-full mr-2 sm:mr-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 sm:gap-2">
            {leftPasses.map((pass) => renderFloatingPass(pass, true))}
          </div>

          {/* Square Dark Diamond-Patterned Egg Preview Box */}
          <div className="relative w-[228px] sm:w-[264px] rounded-2xl sim-diamond-bg-dark border-[3.5px] border-slate-950 shadow-[0_6px_0_#090e1a] pt-5 pb-2.5 px-2.5">
            {/* Straddling Top Cost Pill */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-slate-900 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 py-0.5 whitespace-nowrap z-10">
              <GoldTrophyIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="font-display font-extrabold text-sm sm:text-base text-amber-400 hud-text-stroke-sm leading-none tabular-nums">
                {egg.winCost}
              </span>
              <span
                title={`${egg.name} — Click any pet below to toggle Auto-Delete`}
                className="w-4 h-5 rounded bg-lime-500 border-2 border-slate-950 flex items-center justify-center font-display font-extrabold text-[10px] text-white hud-text-stroke-sm"
              >
                !
              </span>
            </div>

            {/* 3x3 Pet Drop Odds Grid */}
            <div className="grid grid-cols-3 gap-1.5">
              {egg.drops.map((drop) => {
                const entry = PET_CATALOG.find((c) => c.id === drop.petId) || PET_CATALOG[0];
                const isAutoDelete = hud.autoDeletePetIds.includes(entry.id);
                const isSecretUnknown =
                  entry.rarity === 'Secret' && !(hud.discoveredPetVariants[entry.id]?.length > 0);
                return (
                  <button
                    key={drop.petId}
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onToggleAutoDeletePet(entry.id);
                    }}
                    title={`${entry.name} (${entry.rarity} · ${drop.chancePercent}%) — Click to toggle Auto-Delete`}
                    className={`relative aspect-square rounded-xl border-[2.5px] border-slate-950 shadow-[0_2px_0_#090e1a] bg-gradient-to-b ${
                      RARITY_CARD_BG[entry.rarity]
                    } flex items-center justify-center overflow-hidden cursor-pointer transition-transform hover:brightness-105 active:scale-95`}
                  >
                    {/* Top-left Percentage */}
                    <span
                      className={`absolute top-0.5 left-1 z-10 font-display font-extrabold text-[10px] sm:text-[11px] ${
                        RARITY_PCT_COLOR[entry.rarity]
                      } hud-text-stroke-sm leading-none tabular-nums`}
                    >
                      {drop.chancePercent}%
                    </span>

                    <div className={isAutoDelete ? 'opacity-45 grayscale-[35%]' : ''}>
                      <PetCritterSprite
                        rarity={entry.rarity}
                        bodyColor={entry.bodyColor}
                        crestColor={entry.crestColor}
                        speciesIndex={entry.speciesIndex}
                        silhouette={isSecretUnknown}
                        className="w-11 h-11 sm:w-12 sm:h-12 mt-1"
                      />
                    </div>

                    {isSecretUnknown && !isAutoDelete && (
                      <span className="absolute inset-0 flex items-center justify-center pt-1 font-display font-extrabold text-xl sm:text-2xl text-white hud-text-stroke-sm pointer-events-none">
                        ?
                      </span>
                    )}

                    {/* Auto-Delete Red X + Trash Strip */}
                    {isAutoDelete && (
                      <>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                          <X className="w-10 h-10 sm:w-12 sm:h-12 text-rose-500 stroke-[4.5] drop-shadow-[0_2px_0_#090e1a]" />
                        </div>
                        <div className="absolute bottom-0.5 inset-x-1 flex items-center justify-center gap-0.5 z-20 pointer-events-none">
                          <TrashBinIcon className="w-3 h-3" />
                          <span className="w-2 h-2 rounded-full bg-white border border-slate-950" />
                          <span className="w-2 h-2 rounded-full bg-yellow-300 border border-slate-950" />
                          <span className="w-2 h-2 rounded-full bg-gradient-to-tr from-rose-400 via-amber-300 to-cyan-400 border border-slate-950" />
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Floating Gamepasses */}
          <div className="absolute left-full ml-2 sm:ml-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 sm:gap-2">
            {rightPasses.map((pass) => renderFloatingPass(pass, false))}
          </div>
        </div>

        {/* Bottom Action Keys: E (Open 1), R (Open 3 / 6), T (Auto) */}
        <div className="mt-2.5 flex items-start justify-center gap-3 sm:gap-4">
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onHatchEgg(egg.id, 1);
            }}
            className="flex flex-col items-center cursor-pointer transition-transform hover:scale-105 active:translate-y-0.5"
          >
            <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-b from-cyan-300 to-sky-500 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center font-display font-extrabold text-xl sm:text-2xl text-white hud-text-stroke-sm">
              E
            </span>
            <span className="mt-0.5 font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none">
              Open 1
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onHatchEgg(egg.id, multiCount);
            }}
            className="flex flex-col items-center cursor-pointer transition-transform hover:scale-105 active:translate-y-0.5"
          >
            <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-b from-lime-400 to-green-500 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center font-display font-extrabold text-xl sm:text-2xl text-white hud-text-stroke-sm">
              R
            </span>
            <span className="mt-0.5 font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none">
              Open {multiCount}
            </span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleAutoHatch(egg.id);
            }}
            className="flex flex-col items-center cursor-pointer transition-transform hover:scale-105 active:translate-y-0.5"
          >
            <span
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center font-display font-extrabold text-xl sm:text-2xl text-white hud-text-stroke-sm ${
                isAutoHatching
                  ? 'bg-gradient-to-b from-amber-300 to-orange-500 ring-2 ring-white'
                  : 'bg-gradient-to-b from-lime-400 to-green-500'
              }`}
            >
              T
            </span>
            <span className="mt-0.5 font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm leading-none">
              {isAutoHatching ? 'Auto ON' : 'Auto'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
