/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ArrowLeftRight, TableProperties, Compass, Users, TrendingUp, Sliders } from "lucide-react";
import { Tool, ToolLayer } from "./types";
import { TOOLS_DATA } from "./data";
import InteractiveMatrix from "./components/InteractiveMatrix";
import Compare from "./components/Compare";
import Wizard from "./components/Wizard";
import DetailModal from "./components/DetailModal";

export default function App() {
  const [activeTab, setActiveTab] = useState<"matrix" | "compare" | "wizard">("matrix");
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [layerQuickFilter, setLayerQuickFilter] = useState<string>("ALL");
  const [compareIds, setCompareIds] = useState<string[]>(["google-flow-veo", "klingai", "seedance"]);

  const regisseursCount = TOOLS_DATA.filter((t) => t.layer === ToolLayer.REGISSEUR).length;
  const performanceCount = TOOLS_DATA.filter((t) => t.layer === ToolLayer.PERFORMANCE).length;
  const creatiefCount = TOOLS_DATA.filter((t) => t.layer === ToolLayer.CREATIEF).length;

  const handleOpenCompareWith = (toolIds: string[]) => {
    const validIds = toolIds.filter((id) => TOOLS_DATA.some((t) => t.id === id)).slice(0, 3);
    if (validIds.length > 0) {
      setCompareIds(validIds);
    }
    setSelectedTool(null);
    setActiveTab("compare");
  };

  const handleAddToCompare = (toolId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(toolId)) return prev;
      if (prev.length < 3) return [...prev, toolId];
      return [prev[0], prev[1], toolId];
    });
    setSelectedTool(null);
    setActiveTab("compare");
  };

  const handleQuickLayerSelect = (layer: string) => {
    setLayerQuickFilter((prev) => (prev === layer ? "ALL" : layer));
    setActiveTab("matrix");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans" id="app-root-container">
      {/* Top Bar: 3-zone contract */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-xs sticky top-0 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-8">
            {/* Zone 1: Brand title */}
            <button
              onClick={() => {
                setActiveTab("matrix");
                setSelectedTool(null);
                setLayerQuickFilter("ALL");
              }}
              className="font-display text-lg font-bold tracking-tight text-slate-900 hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-600 rounded"
              id="header-logo-button"
            >
              AI Video Landschap Matrix
            </button>

            {/* Zone 2: Clean text navigation */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Hoofdnavigatie">
              <button
                onClick={() => setActiveTab("matrix")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === "matrix"
                    ? "border-slate-900 text-slate-900 font-semibold"
                    : "border-transparent hover:text-slate-900"
                }`}
                id="nav-link-matrix"
              >
                Matrix
              </button>
              <button
                onClick={() => setActiveTab("compare")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === "compare"
                    ? "border-slate-900 text-slate-900 font-semibold"
                    : "border-transparent hover:text-slate-900"
                }`}
                id="nav-link-compare"
              >
                Vergelijker
              </button>
              <button
                onClick={() => setActiveTab("wizard")}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === "wizard"
                    ? "border-slate-900 text-slate-900 font-semibold"
                    : "border-transparent hover:text-slate-900"
                }`}
                id="nav-link-wizard"
              >
                Keuzehulp
              </button>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center shrink-0">
              <button
                onClick={() => setActiveTab("wizard")}
                className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                id="header-cta-wizard"
              >
                Start Keuzehulp
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Intro Editorial Banner */}
        <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          <div className="relative z-10 max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-300 tracking-wide">
              <span>Waisheid</span>
              <span aria-hidden="true">·</span>
              <span>December 2026</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{TOOLS_DATA.length} AI-videoplatforms</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance text-white">
              Een vergelijking van 10 AI video tools
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Het landschap van generatieve AI-video is eind 2026 verschoven van losse clips naar native 4K-audio, multi-shot storyboards en agent-gedreven videoproductie. Vergelijk de platforms op strategische laag, technische specificaties en concrete zakelijke use cases.
            </p>
          </div>
        </section>

        {/* Interactive Layer Filter Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="metric-cards" aria-label="Strategische lagen">
          <button
            onClick={() => handleQuickLayerSelect(ToolLayer.REGISSEUR)}
            className={`text-left bg-white rounded-xl border p-5 flex items-center justify-between transition-colors cursor-pointer ${
              layerQuickFilter === ToolLayer.REGISSEUR && activeTab === "matrix"
                ? "border-blue-500 ring-1 ring-blue-500"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div>
              <span className="text-xs font-semibold text-slate-500 block mb-1">Regisseurs</span>
              <span className="text-2xl font-display font-bold text-slate-900 tabular-nums">{regisseursCount} tools</span>
              <p className="text-xs text-slate-500 mt-1">Volledige scènes, 4K &amp; multi-shot</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5" />
            </div>
          </button>

          <button
            onClick={() => handleQuickLayerSelect(ToolLayer.PERFORMANCE)}
            className={`text-left bg-white rounded-xl border p-5 flex items-center justify-between transition-colors cursor-pointer ${
              layerQuickFilter === ToolLayer.PERFORMANCE && activeTab === "matrix"
                ? "border-amber-500 ring-1 ring-amber-500"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div>
              <span className="text-xs font-semibold text-slate-500 block mb-1">Performance</span>
              <span className="text-2xl font-display font-bold text-slate-900 tabular-nums">{performanceCount} platforms</span>
              <p className="text-xs text-slate-500 mt-1">Avatars, Agents, Lip-sync &amp; Flows</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
          </button>

          <button
            onClick={() => handleQuickLayerSelect(ToolLayer.CREATIEF)}
            className={`text-left bg-white rounded-xl border p-5 flex items-center justify-between transition-colors cursor-pointer ${
              layerQuickFilter === ToolLayer.CREATIEF && activeTab === "matrix"
                ? "border-emerald-500 ring-1 ring-emerald-500"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div>
              <span className="text-xs font-semibold text-slate-500 block mb-1">Creatief</span>
              <span className="text-2xl font-display font-bold text-slate-900 tabular-nums">{creatiefCount} platform</span>
              <p className="text-xs text-slate-500 mt-1">Esthetiek, Edit Model &amp; Animatie</p>
            </div>
            <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
          </button>
        </section>

        {/* Workspace Toolbar & Legend */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-3 gap-3" id="tab-controls-root">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit overflow-x-auto">
            <button
              onClick={() => setActiveTab("matrix")}
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "matrix"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              id="tab-btn-matrix"
            >
              <TableProperties className="w-3.5 h-3.5" />
              <span>Interactieve Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab("compare")}
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "compare"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              id="tab-btn-compare"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Directe Vergelijker</span>
            </button>

            <button
              onClick={() => setActiveTab("wizard")}
              className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "wizard"
                  ? "bg-white text-indigo-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              id="tab-btn-wizard"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Keuzehulp Wizard</span>
            </button>
          </div>

          {/* Matching Legend */}
          <div className="flex items-center gap-5 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-emerald-600 text-sm leading-none" aria-hidden="true">✓</span>
              <span>Beste fit</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-500 text-sm leading-none" aria-hidden="true">○</span>
              <span>Ondersteunend</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-slate-300 text-sm leading-none" aria-hidden="true">—</span>
              <span>Niet bedoeld</span>
            </div>
          </div>
        </div>

        {/* Active View */}
        <div className="min-h-[420px]">
          {activeTab === "matrix" && (
            <InteractiveMatrix
              onSelectTool={(t) => setSelectedTool(t)}
              selectedLayer={layerQuickFilter}
              onChangeLayer={setLayerQuickFilter}
              compareIds={compareIds}
              onToggleCompare={(id) => {
                setCompareIds((prev) => {
                  if (prev.includes(id)) {
                    return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
                  }
                  if (prev.length < 3) return [...prev, id];
                  return [prev[0], prev[1], id];
                });
              }}
              onOpenCompare={() => setActiveTab("compare")}
            />
          )}

          {activeTab === "compare" && (
            <Compare
              selectedTools={compareIds}
              onChangeSelectedTools={setCompareIds}
              onSelectTool={(t) => setSelectedTool(t)}
            />
          )}

          {activeTab === "wizard" && (
            <Wizard
              onSelectTool={(t) => setSelectedTool(t)}
              onCompareTopTools={(ids) => handleOpenCompareWith(ids)}
            />
          )}
        </div>

        {/* Footer */}
        <footer className="pt-8 border-t border-slate-200 text-slate-500 text-xs flex flex-col sm:flex-row gap-2 justify-between items-center mt-12 pb-12">
          <p>2026 | Waisheid werk wijzer met AI | Let op AI antwoorden kunnen fouten bevatten</p>
          <p className="font-mono tabular-nums">Last update: 7 december 2026 · Versie 5.0</p>
        </footer>

        {/* Detail Modal */}
        <DetailModal
          tool={selectedTool}
          onClose={() => setSelectedTool(null)}
          onAddToCompare={handleAddToCompare}
        />
      </main>
    </div>
  );
}
