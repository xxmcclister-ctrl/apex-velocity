import React, { useMemo, useState } from 'react';
import { Check, CheckCircle2, Copy, Download, Layers, ShieldCheck } from 'lucide-react';
import { auditLuauBundle, generateRobloxLuauBundle } from '../roblox/luauGenerator';
import { SimulatorModalShell } from './SimulatorModalShell';

interface LuauStudioModalProps {
  open: boolean;
  onClose: () => void;
}

const ARCHITECTURE_COMPARISON = [
  {
    zone: 'Green Grass Peninsula & Blue Hub',
    original: 'Flat studded baseplate or autumn-orange floor enclosed near an abrupt skybox rim.',
    upgraded:
      'Royal-blue grid hub wrapped by a yellow perimeter fence, dark-green grass peninsula, instanced pines, turquoise ocean shelf, and slate mountain cliffs.',
    accent: 'from-cyan-300 to-sky-500',
  },
  {
    zone: 'Dual 6-Treadmill Checker Islands',
    original: 'Per-treadmill cloned Scripts and polling loops that duplicate listeners and cause server lag.',
    upgraded:
      'Two symmetrical gold-trimmed checker islands housing 12 treadmills (with Starter Emerald Belt at 0 MPH) driven by CollectionService + Attributes.',
    accent: 'from-emerald-300 to-green-500',
  },
  {
    zone: '26,000-Stud Blue Highway & Gates',
    original: 'Short flat track segments prone to Z-fighting and unvalidated finish-line triggers.',
    upgraded:
      '26,000-stud cobalt-blue 4-lane highway with white borders, checkered start arch, and 10 progressive Win gates (+1W up to +40W Finish) with server cooldown checks.',
    accent: 'from-blue-400 to-indigo-600',
  },
  {
    zone: 'Red-Carpet Wings & Security',
    original: 'Legacy wait()/spawn() patterns or client-trusted proximity triggers without rate limits.',
    upgraded:
      '--!strict Luau modules using EL4CTEO/roblox-skills: Shoes, Pet Eggs, Partners, Energy Core surge, typeof + math.isfinite guards, and PlayerRemoving cleanup.',
    accent: 'from-fuchsia-400 to-purple-600',
  },
];

export const LuauStudioModal: React.FC<LuauStudioModalProps> = ({ open, onClose }) => {
  const files = useMemo(() => generateRobloxLuauBundle(), []);
  const auditChecks = useMemo(() => auditLuauBundle(files), [files]);
  const [activeTab, setActiveTab] = useState<'breakdown' | 'luau'>('breakdown');
  const [selectedFileId, setSelectedFileId] = useState(files[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!open) return null;

  const activeFile = files.find((f) => f.id === selectedFileId) || files[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.code);
      setCopiedId(activeFile.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const handleDownloadFile = () => {
    const blob = new Blob([activeFile.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.title;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    const combined = files
      .map(
        (f) =>
          `-- ============================================================\n-- FILE: ${f.robloxPath} (${f.runContext})\n-- ============================================================\n\n${f.code}`
      )
      .join('\n\n');
    const blob = new Blob([combined], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ApexVelocity_SpeedTraining_RobloxBundle.luau';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <SimulatorModalShell
      open={open}
      title="Studio"
      titleId="luau-modal-title"
      onClose={onClose}
      maxWidthClass="max-w-4xl"
      headerControls={
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('breakdown')}
            className={`inline-flex items-center gap-1.5 rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 sm:px-3.5 py-1.5 font-display font-extrabold text-xs sm:text-sm text-white hud-text-stroke-sm cursor-pointer transition-transform active:translate-y-0.5 ${
              activeTab === 'breakdown'
                ? 'bg-gradient-to-b from-cyan-300 to-sky-500 ring-2 ring-white'
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Map Upgrades</span>
            <span className="sm:hidden">Map</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('luau')}
            className={`inline-flex items-center gap-1.5 rounded-xl border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-2.5 sm:px-3.5 py-1.5 font-display font-extrabold text-xs sm:text-sm text-white hud-text-stroke-sm cursor-pointer transition-transform active:translate-y-0.5 ${
              activeTab === 'luau'
                ? 'bg-gradient-to-b from-cyan-300 to-sky-500 ring-2 ring-white'
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Luau (4)</span>
          </button>
        </div>
      }
      footer={
        <>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-lime-400 to-green-500 hover:brightness-105 active:translate-y-0.5 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-4 py-1.5 font-display font-extrabold text-xs sm:text-sm text-white hud-text-stroke-sm cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Download All (.luau)
            </button>
          </div>
          <div className="hidden sm:block rounded-xl bg-slate-900 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] px-3 py-1 font-display font-extrabold text-xs text-slate-200">
            EL4CTEO/roblox-skills · {auditChecks.filter((c) => c.passed).length}/{auditChecks.length} Passed
          </div>
        </>
      }
    >
      {activeTab === 'breakdown' ? (
        <div className="space-y-4 pt-1 pb-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ARCHITECTURE_COMPARISON.map((item) => (
              <div
                key={item.zone}
                className="rounded-xl bg-slate-900 border-[3px] border-slate-950 shadow-[0_3px_0_#090e1a] overflow-hidden"
              >
                <div className={`bg-gradient-to-r ${item.accent} px-3.5 py-2 border-b-[3px] border-slate-950`}>
                  <h3 className="font-display font-extrabold text-sm sm:text-base text-white hud-text-stroke-sm">
                    {item.zone}
                  </h3>
                </div>
                <div className="p-3 space-y-2 text-xs leading-relaxed text-slate-300">
                  <div>
                    <strong className="text-white">Original (105553804282308):</strong> {item.original}
                  </div>
                  <div>
                    <strong className="text-emerald-400">Upgraded Map:</strong> {item.upgraded}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900 border-[3px] border-slate-950 p-3.5">
            <h3 className="font-display font-extrabold text-sm text-white mb-2.5">
              Automated EL4CTEO/roblox-skills Audit Results
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {auditChecks.map((check) => (
                <div key={check.id} className="flex items-start gap-2 text-xs">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      check.passed ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  />
                  <div>
                    <div className="font-bold text-slate-100">{check.label}</div>
                    <div className="text-slate-300 mt-0.5">{check.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 pt-1 pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {files.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() => setSelectedFileId(file.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono-code font-bold border-[2.5px] border-slate-950 shadow-[0_2px_0_#090e1a] transition-colors cursor-pointer ${
                  activeFile.id === file.id
                    ? 'bg-gradient-to-b from-sky-400 to-blue-600 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-100'
                }`}
              >
                {file.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-900 border-[2.5px] border-slate-950 px-3.5 py-2.5">
            <div>
              <div className="text-xs font-mono-code font-bold text-sky-400">{activeFile.robloxPath}</div>
              <div className="text-xs font-medium text-slate-300 mt-0.5">
                {activeFile.runContext} · {activeFile.summary}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border-2 border-slate-950 text-xs font-bold text-slate-100 cursor-pointer"
              >
                {copiedId === activeFile.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadFile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-b from-sky-400 to-blue-600 border-2 border-slate-950 text-xs font-extrabold text-white hud-text-stroke-sm cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Save File
              </button>
            </div>
          </div>

          <pre className="rounded-xl bg-slate-950 border-[3px] border-slate-950 p-3.5 text-xs font-mono-code text-slate-100 overflow-x-auto max-h-[38vh] leading-relaxed">
            <code>{activeFile.code}</code>
          </pre>
        </div>
      )}
    </SimulatorModalShell>
  );
};
