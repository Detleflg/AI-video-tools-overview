/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Search, ArrowUpRight, SlidersHorizontal, Info, AlertTriangle, Volume2, ArrowLeftRight, Check } from "lucide-react";
import { Tool, Rating, ToolLayer } from "../types";
import { TOOLS_DATA, CAPABILITIES } from "../data";

interface InteractiveMatrixProps {
  onSelectTool: (tool: Tool) => void;
  selectedLayer: string;
  onChangeLayer: (layer: string) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onOpenCompare: () => void;
}

export default function InteractiveMatrix({
  onSelectTool,
  selectedLayer,
  onChangeLayer,
  compareIds,
  onToggleCompare,
  onOpenCompare
}: InteractiveMatrixProps) {
  const [search, setSearch] = useState("");
  const [selectedCapabilityFilter, setSelectedCapabilityFilter] = useState<string>("ALL");
  const [minRatingFilter, setMinRatingFilter] = useState<string>("ALL");
  const [audioOnly, setAudioOnly] = useState(false);

  const filteredTools = TOOLS_DATA.filter((tool) => {
    const q = search.toLowerCase();
    const searchMatch =
      tool.name.toLowerCase().includes(q) ||
      tool.layerDetail.toLowerCase().includes(q) ||
      tool.latestModel.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.updateSummary.toLowerCase().includes(q);

    const layerMatch = selectedLayer === "ALL" || tool.layer === selectedLayer;
    const audioMatch = !audioOnly || tool.hasNativeAudio;

    let ratingMatch = true;
    if (selectedCapabilityFilter !== "ALL" && minRatingFilter !== "ALL") {
      const rating = tool.scores[selectedCapabilityFilter];
      if (minRatingFilter === "BEST") {
        ratingMatch = rating === Rating.BEST;
      } else if (minRatingFilter === "OK") {
        ratingMatch = rating === Rating.BEST || rating === Rating.OK;
      }
    }

    return searchMatch && layerMatch && audioMatch && ratingMatch;
  });

  const getLayerTextColor = (layer: ToolLayer) => {
    switch (layer) {
      case ToolLayer.REGISSEUR:
        return "text-blue-700";
      case ToolLayer.PERFORMANCE:
        return "text-amber-700";
      case ToolLayer.CREATIEF:
        return "text-emerald-700";
    }
  };

  const hasActiveFilters =
    selectedCapabilityFilter !== "ALL" ||
    selectedLayer !== "ALL" ||
    search !== "" ||
    audioOnly;

  const resetAllFilters = () => {
    setSearch("");
    onChangeLayer("ALL");
    setSelectedCapabilityFilter("ALL");
    setMinRatingFilter("ALL");
    setAudioOnly(false);
  };

  return (
    <div className="space-y-4" id="matrix-container-component">
      {/* Filters and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          <div className="relative w-full lg:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Zoek op tool, model of functie..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-12 py-2 text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-600/15 focus:border-indigo-600 transition-colors text-slate-800"
              id="tool-search-input"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 text-xs font-semibold cursor-pointer"
                id="clear-search-btn"
              >
                Wis
              </button>
            )}
          </div>

          {/* Segmented Layer Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 font-medium mr-1">Laag:</span>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                onClick={() => onChangeLayer("ALL")}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedLayer === "ALL"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                id="layer-filter-all"
              >
                Alles
              </button>
              <button
                onClick={() => onChangeLayer(ToolLayer.REGISSEUR)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedLayer === ToolLayer.REGISSEUR
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-blue-700"
                }`}
                id="layer-filter-regisseur"
              >
                Regisseur
              </button>
              <button
                onClick={() => onChangeLayer(ToolLayer.PERFORMANCE)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedLayer === ToolLayer.PERFORMANCE
                    ? "bg-amber-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-amber-700"
                }`}
                id="layer-filter-performance"
              >
                Performance
              </button>
              <button
                onClick={() => onChangeLayer(ToolLayer.CREATIEF)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedLayer === ToolLayer.CREATIEF
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-emerald-700"
                }`}
                id="layer-filter-creative"
              >
                Creatief
              </button>
            </div>
          </div>
        </div>

        {/* Secondary capability & audio filters + compare shortcut */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3 items-center text-xs">
          <div className="flex items-center gap-1.5 text-slate-500 font-medium">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <span>Filter op use case:</span>
          </div>

          <select
            value={selectedCapabilityFilter}
            onChange={(e) => setSelectedCapabilityFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 focus:outline-hidden focus:border-indigo-500 transition-colors cursor-pointer"
            id="cap-filter-select"
          >
            <option value="ALL">Alle 9 use cases...</option>
            {CAPABILITIES.map((cap) => (
              <option key={cap.key} value={cap.key}>
                {cap.label}
              </option>
            ))}
          </select>

          {selectedCapabilityFilter !== "ALL" && (
            <select
              value={minRatingFilter}
              onChange={(e) => setMinRatingFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 focus:outline-hidden focus:border-indigo-500 transition-colors cursor-pointer"
              id="rating-filter-select"
            >
              <option value="ALL">Alle scores</option>
              <option value="BEST">Uitsluitend Beste fit (✓)</option>
              <option value="OK">Beste fit of Ondersteunend (✓ / ○)</option>
            </select>
          )}

          <button
            onClick={() => setAudioOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              audioOnly
                ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
            id="audio-only-filter-btn"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Met native audio / voice</span>
          </button>

          {hasActiveFilters && (
            <button
              onClick={resetAllFilters}
              className="text-indigo-600 font-semibold hover:underline px-1.5 py-1 cursor-pointer"
              id="clear-all-filters-btn"
            >
              Reset filters
            </button>
          )}

          <button
            onClick={onOpenCompare}
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            id="matrix-open-compare-btn"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Vergelijk ({compareIds.length}/3)</span>
          </button>
        </div>
      </div>

      {/* Main Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full border-collapse" id="matrix-table">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800 text-white font-display text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 text-left font-bold tracking-wide sticky left-0 bg-slate-900 z-10 min-w-[230px] border-r border-slate-800" id="th-name">
                  Tool / Platform
                </th>
                <th className="py-3.5 px-4 text-left font-bold tracking-wide min-w-[195px] border-r border-slate-800" id="th-layer">
                  Laag · Specificatie
                </th>
                {CAPABILITIES.map((cap) => (
                  <th
                    key={cap.key}
                    className="py-3.5 px-2 text-center font-semibold min-w-[108px] text-[10px] leading-tight border-r last:border-r-0 border-slate-800"
                    title={cap.description}
                    id={`th-cap-${cap.key}`}
                  >
                    {cap.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
              {filteredTools.length > 0 ? (
                filteredTools.map((tool) => {
                  const isInCompare = compareIds.includes(tool.id);

                  return (
                    <tr
                      key={tool.id}
                      onClick={() => onSelectTool(tool)}
                      className="hover:bg-slate-50/90 transition-colors cursor-pointer group"
                      id={`row-${tool.id}`}
                    >
                      {/* Name + Model + Compare toggle */}
                      <td className="py-3 px-4 sticky left-0 bg-white group-hover:bg-slate-50 transition-colors z-10 min-w-[230px] border-r border-slate-100">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-display font-bold text-slate-900 group-hover:text-indigo-600 transition-colors flex items-center gap-1">
                              <span className="truncate">{tool.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-indigo-500 transition-opacity shrink-0" />
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 mt-0.5 truncate tabular-nums">
                              {tool.maxResolution} · {tool.maxDuration}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleCompare(tool.id);
                            }}
                            title={isInCompare ? "Verwijderen uit vergelijker" : "Toevoegen aan vergelijker"}
                            aria-label={isInCompare ? `Verwijder ${tool.name} uit vergelijker` : `Voeg ${tool.name} toe aan vergelijker`}
                            className={`mt-0.5 h-6 w-6 rounded flex items-center justify-center border text-[10px] transition-colors shrink-0 cursor-pointer ${
                              isInCompare
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-white border-slate-200 text-slate-400 hover:border-slate-400 hover:text-slate-700"
                            }`}
                            id={`matrix-compare-toggle-${tool.id}`}
                          >
                            {isInCompare ? <Check className="w-3.5 h-3.5" /> : <ArrowLeftRight className="w-3 h-3" />}
                          </button>
                        </div>
                      </td>

                      {/* Layer & Detail (unboxed metadata with separator) */}
                      <td className="py-3 px-4 border-r border-slate-100">
                        <div className="flex flex-col gap-0.5">
                          <span className={`text-xs font-bold ${getLayerTextColor(tool.layer)}`}>
                            {tool.layer}
                          </span>
                          <span className="text-[11px] text-slate-500 font-mono truncate max-w-[175px]" title={tool.layerDetail}>
                            {tool.layerDetail}
                          </span>
                        </div>
                      </td>

                      {/* Capabilities Scores */}
                      {CAPABILITIES.map((cap) => {
                        const rating = tool.scores[cap.key];

                        let cellBg = "";
                        let content = <span className="text-slate-300 font-mono" aria-label="Niet bedoeld">—</span>;

                        if (rating === Rating.BEST) {
                          if (tool.layer === ToolLayer.REGISSEUR) {
                            cellBg = "bg-blue-50/35";
                            content = <span className="text-blue-600 font-bold text-base" title="Beste fit" aria-label="Beste fit">✓</span>;
                          } else if (tool.layer === ToolLayer.PERFORMANCE) {
                            cellBg = "bg-amber-50/45";
                            content = <span className="text-amber-600 font-bold text-base" title="Beste fit" aria-label="Beste fit">✓</span>;
                          } else {
                            cellBg = "bg-emerald-50/45";
                            content = <span className="text-emerald-600 font-bold text-base" title="Beste fit" aria-label="Beste fit">✓</span>;
                          }
                        } else if (rating === Rating.OK) {
                          content = <span className="text-slate-500 font-semibold text-base" title="Ondersteunend" aria-label="Ondersteunend">○</span>;
                        }

                        return (
                          <td
                            key={cap.key}
                            className={`py-3 px-2 text-center border-r last:border-r-0 border-slate-100 ${cellBg}`}
                          >
                            <div className="flex justify-center select-none">
                              {content}
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-slate-500 font-medium">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <AlertTriangle className="w-7 h-7 text-slate-300" />
                      <p>Geen video tools gevonden die voldoen aan deze filters.</p>
                      <button
                        onClick={resetAllFilters}
                        className="text-xs text-indigo-600 font-semibold hover:underline cursor-pointer"
                        id="failed-results-reset-btn"
                      >
                        Alle filters wissen
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Matrix Footnote */}
        <div className="bg-slate-50 px-4 py-3 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Klik op een rij voor het volledige profiel of klik op het vergelijk-icoon om tools naast elkaar te zetten.</span>
          </div>
          <div className="font-mono tabular-nums">
            Gevonden: <strong className="text-slate-800">{filteredTools.length}</strong> van {TOOLS_DATA.length} tools
          </div>
        </div>
      </div>
    </div>
  );
}
