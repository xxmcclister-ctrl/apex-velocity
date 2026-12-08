import React from 'react';
import { Code2, Play } from 'lucide-react';

interface TitleOverlayProps {
  onStart: () => void;
  onOpenLuau: () => void;
}

export const TitleOverlay: React.FC<TitleOverlayProps> = ({ onStart, onOpenLuau }) => {
  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-end p-4 md:p-6">
      <div className="pointer-events-auto self-center flex flex-wrap items-center justify-center gap-2.5 rounded-xl bg-slate-950/88 border border-white/15 px-3.5 py-2 shadow-xl">
        <button
          type="button"
          data-start="true"
          onClick={onStart}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 active:translate-y-0.5 text-slate-950 font-display font-bold text-sm tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Enter Arena
        </button>

        <button
          type="button"
          onClick={onOpenLuau}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium text-xs border border-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <Code2 className="w-3.5 h-3.5 text-sky-400" />
          Map &amp; Luau
        </button>

        <span className="hidden sm:inline text-xs text-slate-300 tracking-wide pl-1">
          WASD Move · Shift Lock · Space Jump · E Interact · V Orbit Cam
        </span>
      </div>
    </div>
  );
};
