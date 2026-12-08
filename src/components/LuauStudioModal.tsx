import React, { useMemo, useState } from 'react';
import { Check, CheckCircle2, Copy, Download, Layers, ShieldCheck, X } from 'lucide-react';
import { auditLuauBundle, generateRobloxLuauBundle } from '../roblox/luauGenerator';

interface LuauStudioModalProps {
  open: boolean;
  onClose: () => void;
}

const ARCHITECTURE_COMPARISON = [
  {
    zone: 'Green Grass Peninsula & Blue Hub',
    original: 'Flat studded baseplate or autumn-orange floor enclosed near an abrupt skybox rim.',
    upgraded:
      'Royal-blue grid hub wrapped by a yellow perimeter fence, lush emerald-green grass peninsula, instanced green pines, turquoise ocean shelf, and slate mountain cliffs.',
  },
  {
    zone: 'Dual 6-Treadmill Checker Islands',
    original: 'Per-treadmill cloned Scripts and polling loops that duplicate listeners and cause server lag.',
    upgraded:
      'Two symmetrical gold-trimmed checker islands housing 12 color-coded treadmills driven by a single CollectionService + Attributes Heartbeat loop.',
  },
  {
    zone: 'Blue 4-Lane Highway & Milestone Gates',
    original: 'Separate flat track segments prone to Z-fighting and unvalidated finish-line triggers.',
    upgraded:
      'Cobalt-blue 4-lane highway with crisp white borders, checkered start arch, and progressive +2 / +4 / +7 Ocean Finish gates with server cooldown checks.',
  },
  {
    zone: 'Red-Carpet Wings & Security',
    original: 'Legacy wait()/spawn() patterns or client-trusted proximity triggers without rate limits.',
    upgraded:
      '--!strict Luau modules using EL4CTEO/roblox-skills: Shoes, Pet Eggs, Partners, Energy Core surge, typeof + math.isfinite guards, and PlayerRemoving cleanup.',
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
      .map((f) => `-- ============================================================\n-- FILE: ${f.robloxPath} (${f.runContext})\n-- ============================================================\n\n${f.code}`)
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
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/82 p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="luau-modal-title"
    >
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-slate-900 border border-white/15 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-slate-950">
          <div>
            <h2 id="luau-modal-title" className="font-display font-bold text-xl text-white">
              Speed Training (105553804282308) Map Architecture &amp; Luau Bundle
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Built with EL4CTEO/roblox-skills · Zero deprecated APIs · Streaming-safe &amp; Server-authoritative
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Map Architecture modal"
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-white/10 bg-slate-900">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('breakdown')}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'breakdown' ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Original Map vs. Upgrades
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('luau')}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'luau' ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Roblox Studio Luau Scripts (4)
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadAll}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Download All (.luau)
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'breakdown' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ARCHITECTURE_COMPARISON.map((item) => (
                  <div
                    key={item.zone}
                    className="rounded-xl bg-slate-950/80 border border-white/10 p-4 space-y-2.5"
                  >
                    <h3 className="font-display font-bold text-base text-sky-400">{item.zone}</h3>
                    <div className="text-xs text-slate-400 leading-relaxed">
                      <strong className="text-slate-200">Original Map (105553804282308):</strong> {item.original}
                    </div>
                    <div className="text-xs text-slate-200 leading-relaxed">
                      <strong className="text-emerald-400">Upgraded Arena:</strong> {item.upgraded}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-slate-950/90 border border-white/10 p-4">
                <h3 className="font-display font-bold text-sm text-white mb-3">
                  Automated EL4CTEO/roblox-skills Audit Results
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {auditChecks.map((check) => (
                    <div key={check.id} className="flex items-start gap-2.5 text-xs">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          check.passed ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      />
                      <div>
                        <div className="font-semibold text-slate-100">{check.label}</div>
                        <div className="text-slate-400 mt-0.5">{check.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* File Selector */}
              <div className="flex flex-wrap items-center gap-2">
                {files.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => setSelectedFileId(file.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-code border transition-colors cursor-pointer ${
                      activeFile.id === file.id
                        ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                        : 'bg-slate-950 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {file.title}
                  </button>
                ))}
              </div>

              {/* Active File Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-950 border border-white/10 px-4 py-3">
                <div>
                  <div className="text-xs font-mono-code text-sky-400">{activeFile.robloxPath}</div>
                  <div className="text-xs text-slate-300 mt-0.5">
                    {activeFile.runContext} · {activeFile.summary}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 cursor-pointer"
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-xs font-bold text-slate-950 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Save File
                  </button>
                </div>
              </div>

              {/* Code Viewer */}
              <pre className="rounded-xl bg-slate-950 border border-white/10 p-4 text-xs font-mono-code text-slate-200 overflow-x-auto max-h-[46vh] leading-relaxed">
                <code>{activeFile.code}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
