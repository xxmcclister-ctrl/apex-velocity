import React from 'react';
import { GameSettings, LightingPreset } from '../three/SpeedArenaEngine';
import { SimulatorModalShell } from './SimulatorModalShell';

interface SettingsModalProps {
  open: boolean;
  settings: GameSettings;
  lightingPreset: LightingPreset;
  onClose: () => void;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onSelectLighting: (preset: LightingPreset) => void;
}

const LIGHTING_OPTIONS: Array<{ id: LightingPreset; label: string }> = [
  { id: 'day', label: 'Day' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'twilight', label: 'Night' },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  settings,
  lightingPreset,
  onClose,
  onUpdateSettings,
  onSelectLighting,
}) => {
  const renderSliderRow = (
    label: string,
    value: number,
    onChange: (next: number) => void,
    testId: string
  ) => (
    <div className="rounded-2xl bg-slate-800/95 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3.5 py-2 flex items-center justify-between gap-3">
      <span className="font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm whitespace-nowrap">
        {label}
      </span>

      <div className="relative w-[56%] h-7 flex items-center">
        {/* Track Background */}
        <div className="w-full h-6 rounded-xl bg-slate-950 border-[3px] border-slate-950 overflow-hidden shadow-inner">
          <div
            className="h-full bg-gradient-to-b from-lime-400 to-green-500 transition-[width] duration-75"
            style={{ width: `${value}%` }}
          />
        </div>

        {/* White Chunky Thumb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-lg bg-white border-[3px] border-slate-950 shadow-[0_2px_0_#090e1a]"
          style={{ left: `clamp(14px, ${value}%, calc(100% - 14px))` }}
        />

        <input
          type="range"
          min={0}
          max={100}
          value={value}
          data-testid={testId}
          aria-label={label}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );

  const renderToggleRow = (
    label: string,
    checked: boolean,
    onToggle: () => void,
    testId: string
  ) => (
    <div className="rounded-2xl bg-slate-800/95 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3.5 py-2 flex items-center justify-between gap-3">
      <span className="font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm">
        {label}
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        data-testid={testId}
        onClick={onToggle}
        className={`relative w-16 h-8 rounded-xl border-[3px] border-slate-950 shadow-[0_2px_0_#090e1a] transition-colors cursor-pointer shrink-0 ${
          checked
            ? 'bg-gradient-to-b from-lime-400 to-green-500'
            : 'bg-slate-700'
        }`}
      >
        <span
          className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg bg-white border-[2.5px] border-slate-950 shadow transition-all ${
            checked ? 'right-1' : 'left-1'
          }`}
        />
      </button>
    </div>
  );

  return (
    <SimulatorModalShell
      open={open}
      title="Settings"
      titleId="sim-settings-title"
      theme="dark"
      maxWidthClass="max-w-[490px]"
      heightClass="h-[min(80vh,480px)]"
      onClose={onClose}
    >
      <div className="space-y-2.5 pt-1 pb-2">
        {/* General Section */}
        <h3 className="text-center font-display font-extrabold text-lg sm:text-xl text-white hud-text-stroke-sm leading-tight">
          General
        </h3>
        <div className="space-y-2">
          {renderSliderRow(
            'Music',
            settings.musicVolume,
            (musicVolume) => onUpdateSettings({ musicVolume }),
            'setting-music-slider'
          )}
          {renderSliderRow(
            'Sound Effects',
            settings.sfxVolume,
            (sfxVolume) => onUpdateSettings({ sfxVolume }),
            'setting-sfx-slider'
          )}
        </div>

        {/* Pets Section */}
        <h3 className="text-center font-display font-extrabold text-lg sm:text-xl text-white hud-text-stroke-sm leading-tight pt-1">
          Pets
        </h3>
        <div className="space-y-2">
          {renderToggleRow(
            'Show Your Pets',
            settings.showYourPets,
            () => onUpdateSettings({ showYourPets: !settings.showYourPets }),
            'setting-show-your-pets'
          )}
          {renderToggleRow(
            'Show Other Pets',
            settings.showOtherPets,
            () => onUpdateSettings({ showOtherPets: !settings.showOtherPets }),
            'setting-show-other-pets'
          )}
          {renderToggleRow(
            'Egg Particles',
            settings.eggParticles,
            () => onUpdateSettings({ eggParticles: !settings.eggParticles }),
            'setting-egg-particles'
          )}
        </div>

        {/* Display Section */}
        <h3 className="text-center font-display font-extrabold text-lg sm:text-xl text-white hud-text-stroke-sm leading-tight pt-1">
          Display
        </h3>
        <div className="space-y-2">
          {renderToggleRow(
            'Speed Trails',
            settings.speedTrails,
            () => onUpdateSettings({ speedTrails: !settings.speedTrails }),
            'setting-speed-trails'
          )}

          <div className="rounded-2xl bg-slate-800/95 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3.5 py-2 flex items-center justify-between gap-2">
            <span className="font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm">
              Lighting
            </span>
            <div className="flex items-center gap-1.5">
              {LIGHTING_OPTIONS.map((opt) => {
                const active = lightingPreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectLighting(opt.id)}
                    className={`px-2.5 py-1 rounded-xl border-[2.5px] border-slate-950 font-display font-extrabold text-xs text-white hud-text-stroke-sm cursor-pointer transition-transform active:translate-y-0.5 ${
                      active
                        ? 'bg-gradient-to-b from-lime-400 to-green-500'
                        : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SimulatorModalShell>
  );
};
