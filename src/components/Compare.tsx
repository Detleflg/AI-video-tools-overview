/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ArrowLeftRight, Check, AlertCircle } from "lucide-react";
import { Tool, Rating, ToolLayer } from "../types";
import { TOOLS_DATA, CAPABILITIES } from "../data";

interface CompareProps {
  selectedTools: string[];
  onChangeSelectedTools: (ids: string[]) => void;
  onSelectTool: (tool: Tool) => void;
}

const COMPARE_PRESETS = [
  {
    id: "directors",
    label: "Regisseurs Top 3",
    ids: ["google-flow-veo", "klingai", "seedance"]
  },
  {
    id: "v2v",
    label: "Video-to-Video & Edit",
    ids: ["runway", "higgsfield", "google-flow-veo"]
  },
  {
    id: "avatars",
    label: "Avatars & L&D",
    ids: ["heygen", "synthesia", "elevenlabs"]
  },
  {
    id: "studio",
    label: "All-in-One Studio",
    ids: ["artlist-studio", "elevenlabs", "google-flow-veo"]
  }
];

export default function Compare({
  selectedTools,
  onChangeSelectedTools,
  onSelectTool
}: CompareProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  const toggleTool = (toolId: string) => {
    if (selectedTools.includes(toolId)) {
      if (selectedTools.length > 1) {
        onChangeSelectedTools(selectedTools.filter((id) => id !== toolId));
      }
    } else {
      if (selectedTools.length < 3) {
        onChangeSelectedTools([...selectedTools, toolId]);
      } else {
        onChangeSelectedTools([selectedTools[0], selectedTools[1], toolId]);
      }
    }
  };

  const getRatingMark = (rating: Rating) => {
    switch (rating) {
      case Rating.BEST:
        return (
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/70 text-emerald-800">
            <span className="font-bold text-sm">✓</span>
            <span className="text-[11px] font-semibold">Beste fit</span>
          </div>
        );
      case Rating.OK:
        return (
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
            <span className="font-semibold text-sm">○</span>
            <span className="text-[11px] font-medium">Ondersteunend</span>
          </div>
        );
      case Rating.NONE:
        return (
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50/50 text-slate-400">
            <span className="font-mono text-xs">—</span>
            <span className="text-[11px]">Niet bedoeld</span>
          </div>
        );
    }
  };

  const getLayerTextClass = (layer: ToolLayer) => {
    switch (layer) {
      case ToolLayer.REGISSEUR:
        return "text-blue-700";
      case ToolLayer.PERFORMANCE:
        return "text-amber-700";
      case ToolLayer.CREATIEF:
        return "text-emerald-700";
    }
  };

  const selectedToolsObjects = selectedTools
    .map((id) => TOOLS_DATA.find((t) => t.id === id))
    .filter((t): t is Tool => Boolean(t));

  const visibleCapabilities = onlyDifferences
    ? CAPABILITIES.filter((cap) => {
        if (selectedToolsObjects.length < 2) return true;
        const ratings = selectedToolsObjects.map((t) => t.scores[cap.key]);
        return new Set(ratings).size > 1;
      })
    : CAPABILITIES;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-6" id="compare-section">
      {/* Header & Presets */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-indigo-600 flex items-center gap-1.5 mb-1">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Directe Vergelijker</span>
          </div>
          <h2 className="text-xl font-display font-bold text-slate-900" id="compare-title">
            Vergelijk AI-videoplatforms naast elkaar
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Selecteer maximaal 3 tools of kies een snelle voorselectie om technische specs, updates en use cases te vergelijken.
          </p>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-slate-400 mr-1">Voorselecties:</span>
          {COMPARE_PRESETS.map((preset) => {
            const isActive =
              preset.ids.length === selectedTools.length &&
              preset.ids.every((id) => selectedTools.includes(id));
            return (
              <button
                key={preset.id}
                onClick={() => onChangeSelectedTools(preset.ids)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-slate-900 border-slate-900 text-white"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
                id={`compare-preset-${preset.id}`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tool Selector Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <div className="flex flex-wrap gap-2">
          {TOOLS_DATA.map((t) => {
            const isSelected = selectedTools.includes(t.id);
            return (
              <button
                key={t.id}
                onClick={() => toggleTool(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                }`}
                id={`compare-toggle-${t.id}`}
              >
                {t.name}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setOnlyDifferences((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            onlyDifferences
              ? "bg-indigo-50 border-indigo-300 text-indigo-700"
              : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
          }`}
          id="compare-diff-toggle"
        >
          <span>{onlyDifferences ? "Toon alle use cases" : "Alleen verschillen tonen"}</span>
        </button>
      </div>

      {/* Comparison Grid */}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <div className="min-w-[720px] divide-y divide-slate-100">
          {/* Header row */}
          <div className="grid grid-cols-4 bg-slate-900 text-white p-4 text-xs items-center">
            <div className="font-display font-bold tracking-wide uppercase text-[11px] text-slate-300">
              Specificatie / Use Case
            </div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="text-center px-3">
                <div className="text-[11px] font-mono text-slate-300">
                  {t.layer} · {t.layerDetail}
                </div>
                <h3 className="font-display font-bold text-sm text-white mt-0.5">{t.name}</h3>
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} className="text-center text-slate-400 text-xs italic">
                Selecteer nog een tool
              </div>
            ))}
          </div>

          {/* Technical specs rows (Dec 2026) */}
          <div className="grid grid-cols-4 px-4 py-3 text-xs items-center bg-slate-50/70">
            <div className="font-semibold text-slate-700">Actueel model (dec 2026)</div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="px-3 text-center font-mono text-[11px] font-semibold text-slate-900">
                {t.latestModel}
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>

          <div className="grid grid-cols-4 px-4 py-3 text-xs items-center">
            <div className="font-semibold text-slate-700">Max. clipduur</div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="px-3 text-center font-mono text-[11px] text-slate-700 tabular-nums">
                {t.maxDuration}
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>

          <div className="grid grid-cols-4 px-4 py-3 text-xs items-center bg-slate-50/70">
            <div className="font-semibold text-slate-700">Max. resolutie</div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="px-3 text-center font-mono text-[11px] text-slate-700 tabular-nums">
                {t.maxResolution}
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>

          <div className="grid grid-cols-4 px-4 py-3 text-xs items-center">
            <div className="font-semibold text-slate-700">Audio &amp; lip-sync</div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="px-3 text-center text-[11px] text-slate-700">
                {t.audioSummary}
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>

          <div className="grid grid-cols-4 px-4 py-3.5 text-xs items-start bg-slate-50/70">
            <div className="font-semibold text-slate-700">Belangrijkste update dec 2026</div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="px-3 text-[11px] text-slate-600 leading-relaxed">
                {t.updateSummary}
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>

          {/* Capability matrix */}
          {visibleCapabilities.length > 0 ? (
            visibleCapabilities.map((cap) => (
              <div key={cap.key} className="grid grid-cols-4 px-4 py-3 text-xs items-center hover:bg-slate-50/60 transition-colors">
                <div className="pr-3">
                  <div className="font-semibold text-slate-800">{cap.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{cap.description}</div>
                </div>
                {selectedToolsObjects.map((t) => (
                  <div key={t.id} className="px-3 text-center">
                    {getRatingMark(t.scores[cap.key])}
                  </div>
                ))}
                {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
                  <div key={i} />
                ))}
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-xs text-slate-500">
              De geselecteerde tools scoren gelijk op alle 9 use cases. Schakel &ldquo;Toon alle use cases&rdquo; in om de volledige matrix te zien.
            </div>
          )}

          {/* Pros */}
          <div className="grid grid-cols-4 p-4 text-xs items-start">
            <div className="font-semibold text-emerald-800 flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Pluspunten</span>
            </div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="px-3 space-y-1.5">
                {t.pros.map((p, i) => (
                  <div key={i} className="flex gap-1.5 items-start text-[11px] text-slate-700 leading-relaxed">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>

          {/* Cons */}
          <div className="grid grid-cols-4 p-4 text-xs items-start bg-slate-50/40">
            <div className="font-semibold text-rose-800 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Aandachtspunten</span>
            </div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="px-3 space-y-1.5">
                {t.cons.map((c, i) => (
                  <div key={i} className="flex gap-1.5 items-start text-[11px] text-slate-700 leading-relaxed">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-4 bg-slate-50 p-4 text-xs items-center">
            <div className="font-medium text-slate-500">Profiel &amp; details</div>
            {selectedToolsObjects.map((t) => (
              <div key={t.id} className="text-center px-3">
                <button
                  onClick={() => onSelectTool(t)}
                  className="bg-white border border-slate-200 hover:border-indigo-300 hover:text-indigo-700 text-slate-800 font-semibold px-3.5 py-1.5 rounded-lg text-xs transition-colors whitespace-nowrap cursor-pointer"
                >
                  Volledige details ({getLayerTextClass(t.layer) ? t.layer : ""})
                </button>
              </div>
            ))}
            {Array.from({ length: 3 - selectedToolsObjects.length }).map((_, i) => (
              <div key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
