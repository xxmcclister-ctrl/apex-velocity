import React from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';
import { GameModeState, RaceFinishSummary } from '../three/SpeedArenaEngine';

interface StatusModalsProps {
  gameState: GameModeState;
  lastFinish: RaceFinishSummary | null;
  bestTime: number | null;
  onResume: () => void;
  onRespawn: () => void;
  onReturnToTitle: () => void;
  onContinueTraining: () => void;
}

export const StatusModals: React.FC<StatusModalsProps> = ({
  gameState,
  lastFinish,
  bestTime,
  onResume,
  onRespawn,
  onReturnToTitle,
  onContinueTraining,
}) => {
  if (gameState === 'paused') {
    return (
      <div
        className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/78 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pause-modal-title"
      >
        <div className="w-full max-w-sm rounded-2xl bg-slate-900 border border-white/15 p-6 shadow-2xl text-center">
          <h2 id="pause-modal-title" className="font-display font-bold text-2xl text-white">
            Arena Paused
          </h2>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            Simulation paused. Resume anytime to keep building speed.
          </p>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onResume}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-display font-bold text-sm cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Resume Arena
            </button>
            <button
              type="button"
              onClick={onRespawn}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Respawn at Hub
            </button>
            <button
              type="button"
              onClick={onReturnToTitle}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-white/10 text-slate-300 font-medium text-sm cursor-pointer"
            >
              Return to Title
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'gameover' && lastFinish) {
    return (
      <div
        className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/78 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="finish-modal-title"
      >
        <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-amber-400/40 p-6 shadow-2xl text-center">
          <div className="mx-auto mb-3 w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-400/50 flex items-center justify-center text-amber-300">
            <Trophy className="w-6 h-6" />
          </div>

          <h2 id="finish-modal-title" className="font-display font-bold text-2xl text-white">
            Finish Line Cleared!
          </h2>
          <p className="text-xs text-slate-300 mt-1 mb-5">{lastFinish.trackName}</p>

          <div className="grid grid-cols-3 gap-2.5 mb-6">
            <div className="rounded-xl bg-slate-950 border border-white/10 p-3">
              <div className="text-[11px] text-slate-400">Clear Time</div>
              <div className="font-display font-bold text-lg text-white tabular-nums mt-0.5">
                {lastFinish.clearTimeSeconds.toFixed(2)}s
              </div>
            </div>
            <div className="rounded-xl bg-slate-950 border border-white/10 p-3">
              <div className="text-[11px] text-slate-400">Reward</div>
              <div className="font-display font-bold text-lg text-amber-400 tabular-nums mt-0.5">
                +{lastFinish.winsEarned} Wins
              </div>
            </div>
            <div className="rounded-xl bg-slate-950 border border-white/10 p-3">
              <div className="text-[11px] text-slate-400">Peak Speed</div>
              <div className="font-display font-bold text-lg text-sky-400 tabular-nums mt-0.5">
                {lastFinish.peakMph} MPH
              </div>
            </div>
          </div>

          {bestTime !== null && (
            <div className="text-xs text-slate-400 mb-5 tabular-nums">
              Personal Best Sprint: <strong className="text-slate-100">{bestTime.toFixed(2)}s</strong>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              data-start="true"
              onClick={onContinueTraining}
              className="flex-1 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-display font-bold text-sm cursor-pointer"
            >
              Return to Hub
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
