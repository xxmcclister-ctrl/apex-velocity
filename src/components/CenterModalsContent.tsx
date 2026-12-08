import React, { useMemo, useState } from 'react';
import { Check, Lock, Plus, Search } from 'lucide-react';
import {
  EGG_STATIONS,
  GAMEPASS_CATALOG,
  GamepassItem,
  PARTNER_STATIONS,
  PET_CATALOG,
  PET_RARITIES,
  PetRarity,
  SHOE_UPGRADES,
  TRACK_MILESTONES,
  TREADMILL_STATIONS,
} from '../map/mapBlueprint';
import { HudSnapshot } from '../three/SpeedArenaEngine';
import {
  AllyRunnerIcon,
  AutoTrainShoeIcon,
  BoxStorageIcon,
  CheckeredFlagIcon,
  CloverLuckIcon,
  CrownVipIcon,
  DoubleWinsTrophyIcon,
  EggHatchIcon,
  FastHatchEggIcon,
  GoldTrophyIcon,
  IndexBookIcon,
  PadlockIcon,
  PawSlotIcon,
  PetCritterSprite,
  PlusPetsBadgeIcon,
  RainbowMagicEggIcon,
  SecretSilhouetteIcon,
  ShopBasketIcon,
  SixHatchIcon,
  SortArrowIcon,
  SpeedSneakerIcon,
  TrashBinIcon,
  TreadmillBeltIcon,
} from './GameHudIcons';
import { SimulatorModalShell } from './SimulatorModalShell';

export type CenterPanelKey = 'belts' | 'pets' | 'index' | 'track' | 'shoes' | 'allies' | 'shop' | 'settings' | null;

interface CenterModalsContentProps {
  activePanel: CenterPanelKey;
  hud: HudSnapshot;
  onClose: () => void;
  onTrainTreadmill: (id: string) => void;
  onStartRace: () => void;
  onToggleAutoRace: () => void;
  onToggleAutoTrain: () => void;
  onSelectShoe: (id: string) => void;
  onHatchEgg: (id: string) => void;
  onToggleEquipPet: (petId: string) => void;
  onEquipBestPets: () => void;
  onUnequipAllPets: () => void;
  onToggleLockPet: (petId: string) => void;
  onDeletePet: (petId: string) => void;
  onUpgradePetSlots: () => void;
  onUpgradePetStorage: () => void;
  onRecruitPartner: (id: string) => void;
  onBuyGamepass: (passId: string) => void;
}

const BELT_GRADIENTS = [
  'from-emerald-300 to-green-500',
  'from-rose-400 to-red-600',
  'from-yellow-300 to-amber-500',
  'from-pink-400 to-fuchsia-600',
  'from-orange-400 to-red-500',
  'from-sky-300 to-blue-600',
  'from-cyan-300 to-teal-500',
  'from-emerald-400 to-teal-600',
  'from-rose-300 to-pink-600',
  'from-slate-200 to-slate-400',
  'from-violet-400 to-purple-600',
  'from-amber-300 to-orange-500',
];

function renderGamepassIcon(iconType: GamepassItem['iconType']) {
  switch (iconType) {
    case 'speed':
      return <SpeedSneakerIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'wins':
      return <DoubleWinsTrophyIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'lucky':
      return <CloverLuckIcon color="#4ade80" className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'extra-lucky':
      return <CloverLuckIcon color="#38bdf8" className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'ultra-lucky':
      return <CloverLuckIcon color="#e879f9" className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'secret-hunter':
      return <SecretSilhouetteIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'fast-hatch':
      return <FastHatchEggIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'six-hatch':
      return <SixHatchIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'vip':
      return <CrownVipIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'pets':
      return <PlusPetsBadgeIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
    case 'magic':
      return <RainbowMagicEggIcon className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_2px_0_#090e1a]" />;
  }
}

const RARITY_TAB_GRADIENTS: Record<PetRarity, string> = {
  Common: 'from-sky-400 to-blue-600',
  Rare: 'from-lime-400 to-green-600',
  Epic: 'from-fuchsia-400 to-purple-600',
  Legendary: 'from-yellow-300 to-amber-500',
  Mythic: 'from-violet-400 to-purple-700',
  Exotic: 'from-rose-400 to-red-600',
  Secret: 'from-emerald-300 to-green-600',
};

export const CenterModalsContent: React.FC<CenterModalsContentProps> = ({
  activePanel,
  hud,
  onClose,
  onTrainTreadmill,
  onStartRace,
  onToggleAutoRace,
  onToggleAutoTrain,
  onSelectShoe,
  onHatchEgg,
  onToggleEquipPet,
  onEquipBestPets,
  onUnequipAllPets,
  onToggleLockPet,
  onDeletePet,
  onUpgradePetSlots,
  onUpgradePetStorage,
  onRecruitPartner,
  onBuyGamepass,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [petMode, setPetMode] = useState<'equip' | 'lock' | 'delete'>('equip');
  const [petSortDesc, setPetSortDesc] = useState(true);
  const [selectedRarity, setSelectedRarity] = useState<PetRarity>('Common');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPets = useMemo(() => {
    const base = hud.ownedPets.filter((p) =>
      normalizedQuery ? p.name.toLowerCase().includes(normalizedQuery) : true
    );
    return petSortDesc
      ? [...base].sort((a, b) => Number(b.equipped) - Number(a.equipped) || b.bonusMph - a.bonusMph)
      : base;
  }, [hud.ownedPets, normalizedQuery, petSortDesc]);

  const filteredBelts = useMemo(
    () =>
      TREADMILL_STATIONS.filter((tm) =>
        normalizedQuery ? tm.name.toLowerCase().includes(normalizedQuery) : true
      ),
    [normalizedQuery]
  );

  const filteredShoes = useMemo(
    () =>
      SHOE_UPGRADES.filter((s) =>
        normalizedQuery ? s.name.toLowerCase().includes(normalizedQuery) : true
      ),
    [normalizedQuery]
  );

  const filteredAllies = useMemo(
    () =>
      PARTNER_STATIONS.filter((p) =>
        normalizedQuery ? p.name.toLowerCase().includes(normalizedQuery) : true
      ),
    [normalizedQuery]
  );

  const filteredGamepasses = useMemo(
    () =>
      GAMEPASS_CATALOG.filter((g) =>
        normalizedQuery
          ? g.name.toLowerCase().includes(normalizedQuery) ||
            g.description.toLowerCase().includes(normalizedQuery)
          : true
      ),
    [normalizedQuery]
  );

  const filteredMilestones = useMemo(
    () =>
      TRACK_MILESTONES.filter((m) =>
        normalizedQuery ? m.label.toLowerCase().includes(normalizedQuery) : true
      ),
    [normalizedQuery]
  );

  if (!activePanel) return null;

  const SearchInputPill = (
    <label className="relative flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-sky-400 to-blue-600 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 py-1.5 w-36 sm:w-44 cursor-text">
      <Search className="w-4 h-4 text-white shrink-0 stroke-[3]" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search..."
        aria-label="Search items"
        className="w-full bg-transparent text-xs sm:text-sm font-display font-extrabold text-white placeholder:text-white/90 hud-text-stroke-sm focus:outline-none"
      />
    </label>
  );

  if (activePanel === 'index') {
    const totalVariants = PET_CATALOG.length * 3;
    const discoveredCount = Object.values(hud.discoveredPetVariants).reduce(
      (sum, arr) => sum + arr.length,
      0
    );
    const rarityPets = PET_CATALOG.filter((p) => p.rarity === selectedRarity);

    return (
      <SimulatorModalShell
        open
        title="Index"
        titleId="sim-index-title"
        maxWidthClass="max-w-[540px]"
        onClose={() => {
          setSearchQuery('');
          onClose();
        }}
        headerControls={
          <div className="flex items-center gap-1.5 rounded-full bg-slate-100 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 sm:px-3.5 py-1">
            <IndexBookIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <span className="font-display font-extrabold text-xs sm:text-base text-fuchsia-400 hud-text-stroke-sm tabular-nums whitespace-nowrap">
              {discoveredCount}/{totalVariants} Discovered
            </span>
            <GoldTrophyIcon className="w-5 h-5 shrink-0 ml-0.5" />
            <span className="font-display font-extrabold text-xs sm:text-base text-amber-400 hud-text-stroke-sm tabular-nums whitespace-nowrap">
              +{discoveredCount}%
            </span>
          </div>
        }
      >
        <div className="flex h-full min-h-0 pt-1">
          {/* Left Rarity Tabs */}
          <div className="sim-scroll w-[34%] sm:w-[31%] shrink-0 overflow-y-auto pr-2 flex flex-col gap-1.5">
            {PET_RARITIES.map((rarity) => {
              const active = selectedRarity === rarity;
              return (
                <button
                  key={rarity}
                  type="button"
                  onClick={() => setSelectedRarity(rarity)}
                  className={`relative overflow-hidden rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b ${
                    RARITY_TAB_GRADIENTS[rarity]
                  } py-2 px-2 text-center font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm cursor-pointer transition-transform active:translate-y-0.5 ${
                    active ? 'ring-2 ring-white brightness-110 scale-[1.02]' : 'opacity-90 hover:opacity-100'
                  }`}
                >
                  {rarity}
                </button>
              );
            })}
          </div>

          {/* Thick Vertical Black Divider */}
          <div className="w-[3.5px] bg-slate-950 rounded-full shrink-0 my-0.5" />

          {/* Right Pet Discovery Grid */}
          <div className="sim-scroll flex-1 overflow-y-auto pl-2.5 pr-1">
            <div className="grid grid-cols-3 gap-2 pb-1">
              {rarityPets.map((entry) => {
                const discoveredVars = hud.discoveredPetVariants[entry.id] || [];
                const count = discoveredVars.length;
                const isDiscovered = count > 0;
                return (
                  <div
                    key={entry.id}
                    title={
                      isDiscovered
                        ? `${entry.name} (${entry.rarity}) · +${Math.round(entry.bonusMph * 100)}%`
                        : `Undiscovered ${entry.rarity} Pet`
                    }
                    className="relative aspect-square rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b from-sky-400 to-blue-600 flex flex-col items-center justify-center p-1 overflow-hidden"
                  >
                    <PetCritterSprite
                      bodyColor={entry.bodyColor}
                      crestColor={entry.crestColor}
                      speciesIndex={entry.speciesIndex}
                      silhouette={!isDiscovered}
                      className="w-12 h-12 sm:w-14 sm:h-14 -mt-1"
                    />
                    {!isDiscovered && (
                      <span className="absolute inset-0 flex items-center justify-center pb-2 font-display font-extrabold text-2xl sm:text-3xl text-white hud-text-stroke-sm pointer-events-none">
                        ?
                      </span>
                    )}
                    <span className="absolute bottom-0.5 inset-x-0 text-center font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm leading-none tabular-nums">
                      {count}/3
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SimulatorModalShell>
    );
  }

  if (activePanel === 'shop') {
    return (
      <SimulatorModalShell
        open
        title="Shop"
        titleId="sim-shop-title"
        maxWidthClass="max-w-[520px]"
        onClose={() => {
          setSearchQuery('');
          onClose();
        }}
        headerControls={
          <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 py-1">
            <GoldTrophyIcon className="w-5 h-5" />
            <span className="font-display font-extrabold text-sm text-amber-400 hud-text-stroke-sm tabular-nums">
              {hud.wins.toLocaleString()} Wins
            </span>
          </div>
        }
        footer={
          <>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 py-1 font-display font-extrabold text-xs sm:text-sm text-amber-400 hud-text-stroke-sm tabular-nums">
              <ShopBasketIcon className="w-5 h-5" />
              <span>
                {hud.ownedGamepassIds.length}/{GAMEPASS_CATALOG.length} Gamepasses
              </span>
            </div>
            {SearchInputPill}
          </>
        }
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 pb-2" data-testid="shop-gamepass-grid">
          {filteredGamepasses.map((pass) => {
            const owned = hud.ownedGamepassIds.includes(pass.id);
            const canAfford = hud.wins >= pass.winCost;
            return (
              <button
                key={pass.id}
                type="button"
                onClick={() => onBuyGamepass(pass.id)}
                className={`relative overflow-hidden rounded-2xl border-[3px] border-slate-950 shadow-[0_4px_0_#090e1a] bg-gradient-to-b ${pass.gradient} p-3 flex flex-col items-center justify-between min-h-[155px] sm:min-h-[168px] cursor-pointer transition-transform hover:brightness-105 active:translate-y-0.5 ${
                  owned ? 'ring-2 ring-lime-300' : ''
                }`}
              >
                {/* Radial Sunburst Backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-conic-gradient(from 0deg, #ffffff 0deg 15deg, transparent 15deg 30deg)',
                  }}
                />

                {owned && (
                  <span className="absolute top-2 left-2 z-10 w-6 h-6 rounded-md bg-lime-500 border-2 border-slate-950 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white stroke-[4]" />
                  </span>
                )}

                <div className="relative z-10 font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm leading-tight text-center">
                  {pass.name}
                </div>

                <div className="relative z-10 flex items-center justify-center gap-2 my-1">
                  {renderGamepassIcon(pass.iconType)}
                  <p className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm text-left leading-snug max-w-[105px]">
                    {pass.description}
                  </p>
                </div>

                <div
                  className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-xl border-[2.5px] border-slate-950 px-3 py-1 font-display font-extrabold text-xs sm:text-sm tabular-nums shadow-[0_2px_0_#090e1a] ${
                    owned
                      ? 'bg-lime-500 text-white hud-text-stroke-sm'
                      : canAfford
                        ? 'bg-white text-amber-400 hud-text-stroke-sm'
                        : 'bg-slate-900/70 text-slate-200'
                  }`}
                >
                  {owned ? (
                    <span>Owned</span>
                  ) : (
                    <>
                      <GoldTrophyIcon className="w-4 h-4 shrink-0" />
                      <span>{pass.winCost} Wins</span>
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </SimulatorModalShell>
    );
  }

  if (activePanel === 'pets') {
    return (
      <SimulatorModalShell
        open
        title="Pets"
        titleId="sim-pets-title"
        onClose={() => {
          setPetMode('equip');
          setSearchQuery('');
          onClose();
        }}
        headerControls={
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPetMode((m) => (m === 'lock' ? 'equip' : 'lock'))}
              aria-label="Toggle Pet Lock Mode"
              title="Lock / Protect Pets"
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center cursor-pointer transition-transform active:translate-y-0.5 ${
                petMode === 'lock'
                  ? 'bg-gradient-to-b from-yellow-300 to-amber-500 ring-2 ring-white'
                  : 'bg-gradient-to-b from-orange-400 to-rose-500 hover:brightness-105'
              }`}
            >
              <PadlockIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setPetMode((m) => (m === 'delete' ? 'equip' : 'delete'))}
              aria-label="Toggle Pet Remove Mode"
              title="Remove Unlocked Pets"
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center cursor-pointer transition-transform active:translate-y-0.5 ${
                petMode === 'delete'
                  ? 'bg-gradient-to-b from-rose-400 to-red-600 ring-2 ring-white'
                  : 'bg-gradient-to-b from-sky-300 to-blue-500 hover:brightness-105'
              }`}
            >
              <TrashBinIcon className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center gap-2 rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2 py-1">
              <div className="flex items-center gap-1">
                <PawSlotIcon className="w-5 h-5" />
                <span className="font-display font-extrabold text-sm text-white hud-text-stroke-sm tabular-nums">
                  {hud.petCount}/{hud.maxEquippedPets}
                </span>
                <button
                  type="button"
                  onClick={onUpgradePetSlots}
                  aria-label="Add Pet Equip Slot (5 Wins)"
                  title="Add +1 Pet Equip Slot (5 Wins)"
                  className="w-5 h-5 rounded-md bg-lime-500 hover:bg-lime-400 border-2 border-slate-950 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-white stroke-[3.5]" />
                </button>
              </div>

              <div className="w-[2px] h-5 bg-slate-200" />

              <div className="flex items-center gap-1">
                <BoxStorageIcon className="w-5 h-5" />
                <span className="font-display font-extrabold text-sm text-white hud-text-stroke-sm tabular-nums">
                  {hud.ownedPets.length}/{hud.maxPetStorage}
                </span>
                <button
                  type="button"
                  onClick={onUpgradePetStorage}
                  aria-label="Expand Pet Storage (3 Wins)"
                  title="Expand +15 Pet Storage (3 Wins)"
                  className="w-5 h-5 rounded-md bg-lime-500 hover:bg-lime-400 border-2 border-slate-950 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-white stroke-[3.5]" />
                </button>
              </div>
            </div>
          </div>
        }
        footer={
          <>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={onEquipBestPets}
                className="rounded-xl bg-gradient-to-b from-lime-400 to-green-500 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 sm:px-4 py-1.5 font-display font-extrabold text-xs sm:text-base text-white hud-text-stroke-sm cursor-pointer whitespace-nowrap"
              >
                Equip Best
              </button>
              <button
                type="button"
                onClick={onUnequipAllPets}
                className="rounded-xl bg-gradient-to-b from-rose-400 to-red-600 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 sm:px-4 py-1.5 font-display font-extrabold text-xs sm:text-base text-white hud-text-stroke-sm cursor-pointer whitespace-nowrap"
              >
                Unequip All
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setPetSortDesc((v) => !v)}
                aria-label="Toggle Pet Sort Order"
                title={petSortDesc ? 'Sorted by Boost' : 'Sorted by Newest'}
                className="w-9 h-9 rounded-xl bg-gradient-to-b from-cyan-300 to-sky-500 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center cursor-pointer"
              >
                <SortArrowIcon className="w-5 h-5" />
              </button>
              {SearchInputPill}
            </div>
          </>
        }
      >
        <div className="space-y-3 pt-1 pb-2">
          <div className="flex sm:hidden items-center justify-between gap-2 rounded-xl bg-white border-[2.5px] border-slate-950 px-2.5 py-1.5">
            <div className="flex items-center gap-1.5">
              <PawSlotIcon className="w-4 h-4" />
              <span className="font-display font-extrabold text-xs text-white hud-text-stroke-sm tabular-nums">
                {hud.petCount}/{hud.maxEquippedPets}
              </span>
              <button
                type="button"
                onClick={onUpgradePetSlots}
                aria-label="Add Pet Equip Slot (5 Wins)"
                className="w-5 h-5 rounded bg-lime-500 border-2 border-slate-950 flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-3 h-3 text-white stroke-[3.5]" />
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              <BoxStorageIcon className="w-4 h-4" />
              <span className="font-display font-extrabold text-xs text-white hud-text-stroke-sm tabular-nums">
                {hud.ownedPets.length}/{hud.maxPetStorage}
              </span>
              <button
                type="button"
                onClick={onUpgradePetStorage}
                aria-label="Expand Pet Storage (3 Wins)"
                className="w-5 h-5 rounded bg-lime-500 border-2 border-slate-950 flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-3 h-3 text-white stroke-[3.5]" />
              </button>
            </div>
          </div>

          {petMode !== 'equip' && (
            <div className="rounded-xl bg-amber-100 border-2 border-slate-950 px-3 py-1.5 text-xs font-bold text-slate-900 flex items-center justify-between">
              <span>
                {petMode === 'lock'
                  ? 'Lock Mode: Click any pet card to protect or unprotect it.'
                  : 'Remove Mode: Click an unlocked pet card to release it.'}
              </span>
              <button
                type="button"
                onClick={() => setPetMode('equip')}
                className="px-2 py-0.5 rounded bg-slate-950 text-white text-[11px] cursor-pointer"
              >
                Done
              </button>
            </div>
          )}

          {filteredPets.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {filteredPets.map((pet) => (
                <button
                  key={pet.id}
                  type="button"
                  onClick={() => {
                    if (petMode === 'lock') onToggleLockPet(pet.id);
                    else if (petMode === 'delete') onDeletePet(pet.id);
                    else onToggleEquipPet(pet.id);
                  }}
                  title={`${pet.name} (+${Math.round(pet.bonusMph * 100)}% Boost)`}
                  className={`relative aspect-square rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b ${pet.cardGradient} flex flex-col items-center justify-center p-1 cursor-pointer transition-transform hover:brightness-105 active:translate-y-0.5 ${
                    pet.equipped ? 'ring-2 ring-lime-300' : ''
                  }`}
                >
                  {pet.equipped && (
                    <span className="absolute top-1 left-1 w-5 h-5 rounded-md bg-lime-500 border-2 border-slate-950 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white stroke-[4]" />
                    </span>
                  )}
                  {pet.locked && (
                    <span className="absolute top-1 right-1 w-5 h-5 rounded-md bg-amber-400 border-2 border-slate-950 flex items-center justify-center">
                      <Lock className="w-3 h-3 text-slate-950 stroke-[3]" />
                    </span>
                  )}
                  <PetCritterSprite
                    bodyColor={pet.bodyColor}
                    crestColor={pet.crestColor}
                    speciesIndex={pet.speciesIndex}
                    className="w-12 h-12 sm:w-14 sm:h-14"
                  />
                  <span className="absolute bottom-1 right-1.5 font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm leading-none tabular-nums">
                    x{(1 + pet.bonusMph).toFixed(1)}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-slate-100/90 border-2 border-slate-950/20 px-4 py-6 text-center">
              <p className="font-display font-extrabold text-base sm:text-lg text-slate-800">
                {hud.ownedPets.length === 0 ? 'No Pets Hatched Yet!' : 'No Pets Match Your Search'}
              </p>
              <p className="text-xs font-semibold text-slate-600 mt-1">
                {hud.ownedPets.length === 0
                  ? 'Earn Wins on the 26,000-Stud Track, then hatch an Egg below!'
                  : 'Try another pet name or clear the search box.'}
              </p>
            </div>
          )}

          {/* Quick Hatch Egg Strip */}
          <div className="pt-2 border-t-2 border-slate-200/90">
            <div className="text-[11px] font-display font-extrabold text-slate-700 uppercase tracking-wide mb-1.5">
              Hatch New Pets ({hud.wins.toLocaleString()} Wins Available · Active Pet Boost x{hud.petBonusMultiplier.toFixed(1)})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {EGG_STATIONS.map((egg) => (
                <button
                  key={egg.id}
                  type="button"
                  onClick={() => onHatchEgg(egg.id)}
                  className={`flex items-center justify-between rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 py-2 cursor-pointer transition-transform hover:brightness-105 active:translate-y-0.5 ${
                    egg.id === 'egg-golden'
                      ? 'bg-gradient-to-r from-amber-300 to-yellow-500'
                      : 'bg-gradient-to-r from-cyan-300 to-sky-500'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-display font-extrabold text-sm text-white hud-text-stroke-sm">
                    <EggHatchIcon className="w-7 h-7 shrink-0" />
                    {egg.name}
                  </span>
                  <span className="font-display font-extrabold text-xs sm:text-sm text-amber-200 hud-text-stroke-sm tabular-nums">
                    {egg.winCost}W · +{Math.round(egg.petBonusMph * 100)}%
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </SimulatorModalShell>
    );
  }

  if (activePanel === 'belts') {
    return (
      <SimulatorModalShell
        open
        title="Belts"
        titleId="sim-belts-title"
        onClose={() => {
          setSearchQuery('');
          onClose();
        }}
        headerControls={
          <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 py-1">
            <TreadmillBeltIcon className="w-5 h-5" />
            <span className="font-display font-extrabold text-sm text-sky-400 hud-text-stroke-sm tabular-nums">
              {hud.mph.toLocaleString()} MPH
            </span>
          </div>
        }
        footer={
          <>
            <button
              type="button"
              onClick={() => {
                onToggleAutoTrain();
                onClose();
              }}
              className={`inline-flex items-center gap-2 rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-4 py-1.5 font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm cursor-pointer transition-transform active:translate-y-0.5 ${
                hud.autoTrain
                  ? 'bg-gradient-to-b from-sky-400 to-blue-600'
                  : 'bg-gradient-to-b from-lime-400 to-green-500'
              }`}
            >
              <AutoTrainShoeIcon className="w-5 h-5" />
              {hud.autoTrain ? 'Auto Train: ON' : 'Auto Train Best'}
            </button>
            {SearchInputPill}
          </>
        }
      >
        <div className="grid grid-cols-3 gap-2.5 pt-1 pb-2">
          {filteredBelts.map((tm, idx) => {
            const locked = hud.mph < tm.requiredMph;
            const active = hud.activeTreadmillName === tm.name;
            const grad = BELT_GRADIENTS[idx % BELT_GRADIENTS.length];
            return (
              <button
                key={tm.id}
                type="button"
                onClick={() => {
                  onTrainTreadmill(tm.id);
                  if (!locked) onClose();
                }}
                className={`relative rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b ${grad} p-2.5 flex flex-col items-center justify-between min-h-[104px] cursor-pointer transition-transform hover:brightness-105 active:translate-y-0.5 ${
                  locked ? 'opacity-75 grayscale-[30%]' : ''
                } ${active ? 'ring-2 ring-lime-300' : ''}`}
              >
                {active && (
                  <span className="absolute top-1.5 left-1.5 w-5 h-5 rounded-md bg-lime-500 border-2 border-slate-950 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-white stroke-[4]" />
                  </span>
                )}
                {locked && (
                  <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-md bg-slate-900 border-2 border-slate-950 flex items-center justify-center">
                    <Lock className="w-3 h-3 text-amber-300 stroke-[3]" />
                  </span>
                )}
                <TreadmillBeltIcon className="w-9 h-9 mt-1" />
                <div className="w-full text-center">
                  <div className="font-display font-extrabold text-[11px] sm:text-xs text-white hud-text-stroke-sm truncate">
                    {tm.name}
                  </div>
                  <div className="font-display font-extrabold text-xs text-amber-200 hud-text-stroke-sm tabular-nums mt-0.5">
                    {locked ? `${tm.requiredMph.toLocaleString()} MPH` : `+${tm.mphPerSecond}/s`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </SimulatorModalShell>
    );
  }

  if (activePanel === 'shoes') {
    return (
      <SimulatorModalShell
        open
        title="Shoes"
        titleId="sim-shoes-title"
        onClose={() => {
          setSearchQuery('');
          onClose();
        }}
        headerControls={
          <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 py-1">
            <GoldTrophyIcon className="w-5 h-5" />
            <span className="font-display font-extrabold text-sm text-amber-400 hud-text-stroke-sm tabular-nums">
              {hud.wins.toLocaleString()} Wins
            </span>
          </div>
        }
        footer={
          <>
            <button
              type="button"
              onClick={() => {
                const bestOwned = [...SHOE_UPGRADES]
                  .reverse()
                  .find((s) => hud.ownedShoeIds.includes(s.id));
                if (bestOwned) onSelectShoe(bestOwned.id);
              }}
              className="rounded-xl bg-gradient-to-b from-lime-400 to-green-500 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-4 py-1.5 font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm cursor-pointer"
            >
              Equip Best Owned
            </button>
            {SearchInputPill}
          </>
        }
      >
        <div className="grid grid-cols-2 gap-2.5 pt-1 pb-2">
          {filteredShoes.map((shoe) => {
            const owned = hud.ownedShoeIds.includes(shoe.id);
            const equipped = hud.equippedShoeId === shoe.id;
            const grad =
              shoe.tier === 4
                ? 'from-amber-300 via-orange-400 to-rose-500'
                : shoe.tier === 3
                  ? 'from-rose-400 to-red-600'
                  : shoe.tier === 2
                    ? 'from-emerald-300 to-green-500'
                    : 'from-cyan-300 to-sky-500';
            return (
              <button
                key={shoe.id}
                type="button"
                onClick={() => onSelectShoe(shoe.id)}
                className={`relative rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b ${grad} p-3 flex flex-col items-center justify-between min-h-[142px] cursor-pointer transition-transform hover:brightness-105 active:translate-y-0.5 ${
                  equipped ? 'ring-2 ring-lime-300' : ''
                }`}
              >
                {equipped && (
                  <span className="absolute top-2 left-2 w-6 h-6 rounded-md bg-lime-500 border-2 border-slate-950 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white stroke-[4]" />
                  </span>
                )}
                <SpeedSneakerIcon className="w-12 h-12 mt-1" />
                <div className="w-full text-center mt-2">
                  <div className="font-display font-extrabold text-xs sm:text-sm text-white hud-text-stroke-sm">
                    {shoe.name}
                  </div>
                  <div className="font-display font-extrabold text-xs sm:text-sm text-amber-200 hud-text-stroke-sm tabular-nums mt-0.5">
                    {equipped
                      ? `Equipped · x${shoe.multiplier}`
                      : owned
                        ? `Equip · x${shoe.multiplier}`
                        : `${shoe.winCost}W · x${shoe.multiplier}`}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </SimulatorModalShell>
    );
  }

  if (activePanel === 'allies') {
    return (
      <SimulatorModalShell
        open
        title="Partners"
        titleId="sim-allies-title"
        onClose={() => {
          setSearchQuery('');
          onClose();
        }}
        headerControls={
          <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 py-1">
            <AllyRunnerIcon className="w-5 h-5" />
            <span className="font-display font-extrabold text-sm text-rose-400 hud-text-stroke-sm tabular-nums">
              {hud.partnerCount} Partners · x{hud.partnerBonusMultiplier.toFixed(1)}
            </span>
          </div>
        }
        footer={
          <>
            <div className="rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 py-1.5 font-display font-extrabold text-xs sm:text-sm text-amber-400 hud-text-stroke-sm tabular-nums">
              Wins: {hud.wins.toLocaleString()}
            </div>
            {SearchInputPill}
          </>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 pb-2">
          {filteredAllies.map((partner, idx) => {
            const owned = hud.ownedPartnerIds.includes(partner.id);
            const equipped = hud.equippedPartnerId === partner.id;
            const grad =
              idx === 0
                ? 'from-cyan-300 to-blue-500'
                : idx === 1
                  ? 'from-amber-300 to-orange-500'
                  : 'from-fuchsia-400 to-rose-500';
            return (
              <button
                key={partner.id}
                type="button"
                onClick={() => onRecruitPartner(partner.id)}
                className={`relative rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b ${grad} p-3.5 flex flex-col items-center justify-between gap-2 min-h-[146px] cursor-pointer transition-transform hover:brightness-105 active:translate-y-0.5 ${
                  equipped ? 'ring-2 ring-lime-300' : ''
                }`}
              >
                {equipped && (
                  <span className="absolute top-2 left-2 w-6 h-6 rounded-md bg-lime-500 border-2 border-slate-950 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white stroke-[4]" />
                  </span>
                )}
                <AllyRunnerIcon className="w-12 h-12 shrink-0 mt-1" />
                <div className="text-center">
                  <div className="font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm">
                    {partner.name}
                  </div>
                  <div className="font-display font-bold text-[11px] text-slate-900 bg-white/90 rounded-md px-2 py-0.5 inline-block mt-1">
                    x{partner.bonusMultiplier} Treadmill Gain
                  </div>
                </div>
                <div className="font-display font-extrabold text-sm sm:text-base text-amber-200 hud-text-stroke-sm tabular-nums">
                  {equipped ? 'Equipped' : owned ? 'Equip' : `${partner.winCost}W`}
                </div>
              </button>
            );
          })}
        </div>
      </SimulatorModalShell>
    );
  }

  // TRACK MILESTONES MODAL
  const totalLapWins = TRACK_MILESTONES.reduce((sum, m) => sum + m.winReward, 0);
  return (
    <SimulatorModalShell
      open
      title="Track"
      titleId="sim-track-title"
      onClose={() => {
        setSearchQuery('');
        onClose();
      }}
      headerControls={
        <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-white border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 py-1">
          <GoldTrophyIcon className="w-5 h-5" />
          <span className="font-display font-extrabold text-sm text-amber-400 hud-text-stroke-sm tabular-nums">
            +{totalLapWins}W / 26,000 Studs
          </span>
        </div>
      }
      footer={
        <>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                onToggleAutoRace();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-b from-lime-400 to-green-500 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 sm:px-4 py-1.5 font-display font-extrabold text-xs sm:text-base text-white hud-text-stroke-sm cursor-pointer whitespace-nowrap"
            >
              <CheckeredFlagIcon className="w-5 h-5" />
              {hud.autoRace ? 'Auto Race: ON' : 'Auto Race'}
            </button>
            <button
              type="button"
              onClick={() => {
                onStartRace();
                onClose();
              }}
              className="rounded-xl bg-gradient-to-b from-sky-400 to-blue-600 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 sm:px-4 py-1.5 font-display font-extrabold text-xs sm:text-base text-white hud-text-stroke-sm cursor-pointer whitespace-nowrap"
            >
              Manual Sprint
            </button>
          </div>
          {SearchInputPill}
        </>
      }
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 pb-2">
        {filteredMilestones.map((m, idx) => (
          <div
            key={m.id}
            className={`relative rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] bg-gradient-to-b ${
              m.id === 'gate-finish'
                ? 'from-amber-300 to-orange-500'
                : BELT_GRADIENTS[idx % BELT_GRADIENTS.length]
            } p-2.5 flex flex-col items-center justify-between min-h-[90px]`}
          >
            <GoldTrophyIcon className="w-7 h-7" />
            <div className="text-center mt-1">
              <div className="font-display font-extrabold text-[11px] text-white hud-text-stroke-sm">
                {m.label}
              </div>
              <div className="font-display font-extrabold text-sm text-amber-200 hud-text-stroke-sm tabular-nums">
                +{m.winReward}W
              </div>
            </div>
          </div>
        ))}
      </div>
    </SimulatorModalShell>
  );
};
