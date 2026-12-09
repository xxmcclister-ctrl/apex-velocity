import React from 'react';
import { TRACK_MILESTONES } from '../map/mapBlueprint';
import { RunnerFaceAvatarIcon } from './GameHudIcons';

interface RaceTrackProgressBarProps {
  raceProgress: number;
  raceStuds: number;
  raceElapsed: number;
}

const SEGMENT_COLORS = [
  'bg-emerald-500',
  'bg-cyan-400',
  'bg-rose-500',
  'bg-purple-500',
  'bg-amber-500',
  'bg-teal-400',
  'bg-yellow-400',
  'bg-pink-500',
  'bg-sky-500',
  'bg-lime-400',
];

export const RaceTrackProgressBar: React.FC<RaceTrackProgressBarProps> = ({
  raceProgress,
  raceStuds,
  raceElapsed,
}) => {
  const pct = Math.min(100, Math.max(0, raceProgress * 100));

  return (
    <div
      data-testid="bottom-race-tracker"
      className="w-full max-w-[780px] mx-auto px-2 sm:px-4 pointer-events-none select-none"
    >
      {/* Distance & Elapsed Timer Header */}
      <div className="flex items-center justify-center mb-1.5">
        <div className="inline-flex items-center gap-3 rounded-xl bg-slate-900/95 border-[2.5px] border-slate-950 px-3 py-0.5 shadow-[0_3px_0_#090e1a] text-xs font-display font-extrabold">
          <span className="text-slate-100 tabular-nums">{raceStuds.toLocaleString()} / 26,000 Studs</span>
          <span className="text-sky-400 font-mono-code tabular-nums">{raceElapsed.toFixed(1)}s</span>
        </div>
      </div>

      {/* Multi-Colored Segmented Track Strip + Sliding Player Face */}
      <div className="relative pt-7 pb-1">
        {/* Sliding Player Face + Downward Pointer Triangle */}
        <div
          data-testid="race-face-marker"
          className="absolute top-0 -translate-x-1/2 flex flex-col items-center z-10 transition-[left] duration-100 ease-out"
          style={{ left: `${pct}%` }}
        >
          <RunnerFaceAvatarIcon className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_2px_0_#090e1a]" />
          <svg viewBox="0 0 16 10" className="w-3.5 h-2.5 -mt-1" aria-hidden="true">
            <path d="M2 1h12L8 9 2 1z" fill="#ffffff" stroke="#090e1a" strokeWidth="2.2" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Segmented Distance Bar */}
        <div className="w-full h-7 sm:h-8 rounded-xl border-[3px] border-slate-950 shadow-[0_4px_0_#090e1a] overflow-hidden flex bg-slate-900">
          {TRACK_MILESTONES.map((m, idx) => (
            <div
              key={m.id}
              className={`flex-1 flex items-center justify-center border-r-[2.5px] last:border-r-0 border-slate-950 ${
                SEGMENT_COLORS[idx % SEGMENT_COLORS.length]
              }`}
            >
              <span className="font-display font-extrabold text-[9px] sm:text-xs text-white hud-text-stroke-sm leading-none tracking-tight">
                {m.shortLabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
