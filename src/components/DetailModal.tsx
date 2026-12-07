/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Check, AlertCircle, ArrowLeftRight } from "lucide-react";
import { Tool, Rating, ToolLayer } from "../types";
import { CAPABILITIES } from "../data";

interface DetailModalProps {
  tool: Tool | null;
  onClose: () => void;
  onAddToCompare: (toolId: string) => void;
}

export default function DetailModal({ tool, onClose, onAddToCompare }: DetailModalProps) {
  useEffect(() => {
    if (!tool) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tool, onClose]);

  if (!tool) return null;

  const getLayerTextStyle = (layer: ToolLayer) => {
    switch (layer) {
      case ToolLayer.REGISSEUR:
        return "text-blue-700";
      case ToolLayer.PERFORMANCE:
        return "text-amber-700";
      case ToolLayer.CREATIEF:
        return "text-emerald-700";
    }
  };

  const getRatingBadge = (rating: Rating) => {
    switch (rating) {
      case Rating.BEST:
        return {
          symbol: "✓",
          symbolClass: "text-emerald-600 font-bold",
          textClass: "text-emerald-800 font-semibold",
          text: "Beste fit"
        };
      case Rating.OK:
        return {
          symbol: "○",
          symbolClass: "text-slate-500 font-semibold",
          textClass: "text-slate-700 font-medium",
          text: "Ondersteunend"
        };
      case Rating.NONE:
        return {
          symbol: "—",
          symbolClass: "text-slate-300 font-mono",
          textClass: "text-slate-400",
          text: "Niet bedoeld"
        };
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby={`detail-title-${tool.id}`}>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          id="modal-backdrop"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 10 }}
          transition={{ duration: 0.18 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          id="modal-container"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-200 flex items-start justify-between bg-slate-50">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs mb-1.5">
                <span className={`font-bold ${getLayerTextStyle(tool.layer)}`} id={`detail-layer-${tool.id}`}>
                  {tool.layer}
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-500 font-mono">{tool.layerDetail}</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900" id={`detail-title-${tool.id}`}>
                {tool.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
              aria-label="Sluiten"
              id="close-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            {/* Dec 2026 Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-5 border-b border-slate-100 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Actueel model</span>
                <span className="font-mono font-semibold text-slate-900">{tool.latestModel}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Max. clipduur</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">{tool.maxDuration}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Max. resolutie</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">{tool.maxResolution}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Audio &amp; voice</span>
                <span className="font-medium text-slate-900">{tool.audioSummary}</span>
              </div>
            </div>

            {/* Dec 2026 Update Highlight */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-semibold text-indigo-700 mb-1">Nieuw in december 2026</div>
              <p className="text-slate-700 text-xs leading-relaxed">{tool.updateSummary}</p>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-1.5">Over het platform</h4>
              <p className="text-slate-700 text-sm leading-relaxed">{tool.description}</p>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="border border-emerald-200/80 bg-emerald-50/25 rounded-xl p-4">
                <h5 className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-3">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Pluspunten</span>
                </h5>
                <ul className="space-y-2">
                  {tool.pros.map((pro, index) => (
                    <li key={index} className="text-xs text-slate-700 leading-relaxed flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-rose-200/80 bg-rose-50/25 rounded-xl p-4">
                <h5 className="flex items-center gap-1.5 text-xs font-bold text-rose-800 mb-3">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span>Aandachtspunten</span>
                </h5>
                <ul className="space-y-2">
                  {tool.cons.map((con, index) => (
                    <li key={index} className="text-xs text-slate-700 leading-relaxed flex items-start gap-1.5">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Use Case Scores */}
            <div>
              <h4 className="text-xs font-semibold text-slate-500 mb-3">Beoordeling per use case</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {CAPABILITIES.map((cap) => {
                  const r = tool.scores[cap.key];
                  const badge = getRatingBadge(r);
                  return (
                    <div
                      key={cap.key}
                      className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50/40"
                    >
                      <span className="text-xs font-medium text-slate-800 pr-2">{cap.label}</span>
                      <span className={`inline-flex items-center gap-1.5 text-xs whitespace-nowrap ${badge.textClass}`}>
                        <span className={badge.symbolClass} aria-hidden="true">{badge.symbol}</span>
                        <span>{badge.text}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onAddToCompare(tool.id)}
              className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 font-semibold text-xs px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              id={`compare-from-modal-${tool.id}`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Zet in vergelijker</span>
            </button>

            <a
              href={tool.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
              id={`visit-website-${tool.id}`}
            >
              <span>Website bezoeken</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
