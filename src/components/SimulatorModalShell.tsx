import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface SimulatorModalShellProps {
  open: boolean;
  title: string;
  titleId?: string;
  onClose: () => void;
  headerControls?: React.ReactNode;
  footer?: React.ReactNode;
  maxWidthClass?: string;
  heightClass?: string;
  theme?: 'light' | 'dark';
  children: React.ReactNode;
}

export const SimulatorModalShell: React.FC<SimulatorModalShellProps> = ({
  open,
  title,
  titleId = 'sim-modal-title',
  onClose,
  headerControls,
  footer,
  maxWidthClass = 'max-w-[520px]',
  heightClass = 'h-[min(80vh,500px)]',
  theme = 'light',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/55 p-3 sm:p-6 pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`relative w-full ${maxWidthClass} my-6`}>
        {/* Square-Proportioned Diamond-Patterned Centered Frame */}
        <div
          className={`relative rounded-2xl ${
            theme === 'dark' ? 'sim-diamond-bg-dark' : 'sim-diamond-bg'
          } border-[3.5px] border-slate-950 shadow-[0_7px_0_#090e1a] pt-7 ${
            footer ? 'pb-3' : 'pb-4'
          } px-3 sm:px-4 flex flex-col ${heightClass}`}
        >
          {/* Straddling Top Header Row */}
          <div className="absolute -top-5 left-3 right-3 sm:left-4 sm:right-4 flex items-center justify-between gap-2 pointer-events-none z-10">
            <h2
              id={titleId}
              className="pointer-events-auto font-display font-extrabold text-2xl sm:text-3xl text-white hud-text-stroke-lg tracking-wide leading-none select-none shrink-0"
            >
              {title}
            </h2>

            <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 min-w-0">
              {headerControls}

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-b from-rose-400 to-rose-600 hover:brightness-110 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] flex items-center justify-center shrink-0 cursor-pointer transition-transform"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-white stroke-[3.5]" />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="sim-scroll flex-1 overflow-y-auto pr-1 sm:pr-1.5 min-h-0">
            {children}
          </div>

          {/* In-Flow Straddling Bottom Action Bar */}
          {footer && (
            <div className="relative z-10 pt-2.5 -mb-7 flex flex-wrap items-center justify-between gap-2">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
