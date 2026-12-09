import React from 'react';
import { Code2, Play } from 'lucide-react';

interface TitleOverlayProps {
  onStart: () => void;
  onOpenLuau: () => void;
}

export const TitleOverlay: React.FC<TitleOverlayProps> = ({ onStart, onOpenLuau }) => {
  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-end p-4 md:p-6">
      <div className="pointer-events-auto self-center flex flex-wrap items-center justify-center gap-2.5 rounded-2xl bg-slate-900/95 border-[3px] border-slate-950 px-3.5 py-2 shadow-[0_5px_0_#090e1a]">
        <button
          type="button"
          data-start="true"
          onClick={onStart}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-gradient-to-b from-lime-400 to-green-500 hover:brightness-105 active:translate-y-0.5 border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] text-white font-display font-extrabold text-sm hud-text-stroke-sm tracking-wide transition-transform cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Enter Arena
        </button>

        <button
          type="button"
          onClick={onOpenLuau}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-b from-sky-400 to-blue-600 hover:brightness-105 active:translate-y-0.5 border-[2.5px] border-slate-950 shadow-[0_3px_0_#090e1a] text-white font-display font-extrabold text-xs hud-text-stroke-sm transition-transform cursor-pointer whitespace-nowrap shrink-0"
        >
          <Code2 className="w-3.5 h-3.5" />
          Map &amp; Luau
        </button>

        <span className="hidden sm:inline text-xs font-bold text-slate-200 tracking-wide pl-1">
          WASD Move · Shift Lock · Space Jump · E Interact · V Orbit Cam
        </span>
      </div>
    </div>
  );
};
