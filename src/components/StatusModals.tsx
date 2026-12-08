import React from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { GameModeState, RaceFinishSummary } from '../three/SpeedArenaEngine';
import { GoldTrophyIcon } from './GameHudIcons';
import { SimulatorModalShell } from './SimulatorModalShell';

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
      <SimulatorModalShell
        open
        title="Paused"
        titleId="pause-modal-title"
        onClose={onResume}
        maxWidthClass="max-w-[380px]"
        heightClass="h-auto"
      >
        <div className="text-center pt-1 pb-2">
          <p className="text-sm font-bold text-slate-700 mb-5">
            Arena paused. Jump back in whenever you are ready!
          </p>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onResume}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-b from-lime-400 to-green-500 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] font-display font-extrabold text-base text-white hud-text-stroke-sm cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Resume Arena
            </button>
            <button
              type="button"
              onClick={onRespawn}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-b from-sky-400 to-blue-600 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] font-display font-extrabold text-base text-white hud-text-stroke-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Respawn at Hub
            </button>
            <button
              type="button"
              onClick={onReturnToTitle}
              className="w-full px-4 py-2.5 rounded-xl bg-gradient-to-b from-rose-400 to-red-600 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] font-display font-extrabold text-base text-white hud-text-stroke-sm cursor-pointer"
            >
              Return to Title
            </button>
          </div>
        </div>
      </SimulatorModalShell>
    );
  }

  if (gameState === 'gameover' && lastFinish) {
    return (
      <SimulatorModalShell
        open
        title="Finish!"
        titleId="finish-modal-title"
        onClose={onContinueTraining}
        maxWidthClass="max-w-[440px]"
        heightClass="h-auto"
        footer={
          <button
            type="button"
            data-start="true"
            onClick={onContinueTraining}
            className="w-full rounded-xl bg-gradient-to-b from-lime-400 to-green-500 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-4 py-2 font-display font-extrabold text-base text-white hud-text-stroke-sm cursor-pointer"
          >
            Return to Hub
          </button>
        }
      >
        <div className="text-center pt-1 pb-3">
          <div className="mx-auto mb-2 w-14 h-14 rounded-2xl bg-gradient-to-b from-amber-300 to-orange-500 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center">
            <GoldTrophyIcon className="w-9 h-9" />
          </div>

          <h3 className="font-display font-extrabold text-lg text-slate-900">{lastFinish.trackName}</h3>

          <div className="grid grid-cols-3 gap-2.5 my-4">
            <div className="rounded-xl bg-gradient-to-b from-cyan-300 to-sky-500 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] p-2.5">
              <div className="text-[11px] font-bold text-white hud-text-stroke-sm">Clear Time</div>
              <div className="font-display font-extrabold text-lg text-white hud-text-stroke-sm tabular-nums mt-0.5">
                {lastFinish.clearTimeSeconds.toFixed(2)}s
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-b from-amber-300 to-orange-500 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] p-2.5">
              <div className="text-[11px] font-bold text-white hud-text-stroke-sm">Reward</div>
              <div className="font-display font-extrabold text-lg text-amber-200 hud-text-stroke-sm tabular-nums mt-0.5">
                +{lastFinish.winsEarned}W
              </div>
            </div>
            <div className="rounded-xl bg-gradient-to-b from-fuchsia-400 to-purple-600 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] p-2.5">
              <div className="text-[11px] font-bold text-white hud-text-stroke-sm">Peak Speed</div>
              <div className="font-display font-extrabold text-lg text-white hud-text-stroke-sm tabular-nums mt-0.5">
                {lastFinish.peakMph} MPH
              </div>
            </div>
          </div>

          {bestTime !== null && (
            <div className="text-xs font-bold text-slate-700 tabular-nums">
              Personal Best Sprint: <strong className="text-slate-950">{bestTime.toFixed(2)}s</strong>
            </div>
          )}
        </div>
      </SimulatorModalShell>
    );
  }

  return null;
};
