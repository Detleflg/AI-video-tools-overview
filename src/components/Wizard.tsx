/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { RefreshCw, Award, ArrowRight, ArrowLeftRight, ExternalLink } from "lucide-react";
import { Tool, Rating, ToolLayer } from "../types";
import { TOOLS_DATA, CAPABILITIES } from "../data";

interface WizardProps {
  onSelectTool: (tool: Tool) => void;
  onCompareTopTools: (toolIds: string[]) => void;
}

interface ReasonPart {
  prefix: string;
  highlight: string;
  suffix: string;
}

export default function Wizard({ onSelectTool, onCompareTopTools }: WizardProps) {
  const [step, setStep] = useState<number>(1);
  const [objective, setObjective] = useState<string>("");
  const [needsActors, setNeedsActors] = useState<string>("");
  const [techPriority, setTechPriority] = useState<string>("");
  const [audience, setAudience] = useState<string>("");

  const resetWizard = () => {
    setStep(1);
    setObjective("");
    setNeedsActors("");
    setTechPriority("");
    setAudience("");
  };

  const computeRecommendations = (): { tool: Tool; score: number; reasons: ReasonPart[] }[] => {
    return TOOLS_DATA.map((tool) => {
      let score = 0;
      const reasons: ReasonPart[] = [];

      // 1. Objective match
      if (objective) {
        const rating = tool.scores[objective];
        const label = CAPABILITIES.find((c) => c.key === objective)?.label ?? objective;
        if (rating === Rating.BEST) {
          score += 16;
          reasons.push({ prefix: "Beste fit voor ", highlight: label, suffix: "." });
        } else if (rating === Rating.OK) {
          score += 6;
          reasons.push({ prefix: "Ondersteunend voor ", highlight: label, suffix: "." });
        } else {
          score -= 12;
        }
      }

      // 2. Actors / voice match
      if (needsActors === "yes") {
        const actorsRating = tool.scores["talkingHeadActors"];
        if (actorsRating === Rating.BEST) {
          score += 14;
          reasons.push({ prefix: "Topkeuze voor ", highlight: "sprekende avatars & lip-sync", suffix: "." });
        } else if (actorsRating === Rating.OK) {
          score += 4;
          reasons.push({ prefix: "Ondersteunt ", highlight: "basis pratende karakters", suffix: "." });
        } else {
          score -= 14;
        }
      } else if (needsActors === "voiceover") {
        if (tool.scores["audioVoMusic"] === Rating.BEST) {
          score += 11;
          reasons.push({ prefix: "Ingebouwde ", highlight: "voice-over, dialoog & SFX", suffix: "." });
        } else if (tool.hasNativeAudio) {
          score += 5;
        } else {
          score -= 6;
        }
      } else if (needsActors === "no") {
        if (tool.layer === ToolLayer.REGISSEUR || tool.layer === ToolLayer.CREATIEF) {
          score += 8;
        }
      }

      // 3. Technical / workflow priority (Dec 2026)
      if (techPriority === "native_audio") {
        if (tool.hasNativeAudio && tool.scores["audioVoMusic"] === Rating.BEST) {
          score += 10;
          reasons.push({ prefix: "Directe ", highlight: tool.audioSummary, suffix: "." });
        } else if (!tool.hasNativeAudio) {
          score -= 6;
        }
      } else if (techPriority === "high_res_v2v") {
        if (tool.maxResolution.includes("4K") || tool.scores["videoToVideoRestyle"] === Rating.BEST) {
          score += 10;
          reasons.push({ prefix: "Hoge controle: ", highlight: `${tool.maxResolution} · ${tool.maxDuration}`, suffix: "." });
        }
      } else if (techPriority === "speed_style") {
        if (tool.layer === ToolLayer.CREATIEF || tool.id === "google-flow-veo" || tool.id === "higgsfield" || tool.id === "heygen") {
          score += 8;
          reasons.push({ prefix: "Sterk in ", highlight: "snelle concepten & stijlconsistentie", suffix: "." });
        }
      }

      // 4. Audience / Industry context
      if (audience === "corporate") {
        if (tool.scores["trainingLd"] === Rating.BEST) {
          score += 12;
          reasons.push({ prefix: "Gebouwd voor ", highlight: "L&D, training & enterprise-schaal", suffix: "." });
        }
        if (tool.scores["supportHowTo"] === Rating.BEST) {
          score += 8;
        }
      } else if (audience === "marketing") {
        if (tool.scores["productAdsDemo"] === Rating.BEST) {
          score += 11;
          reasons.push({ prefix: "Sterk voor ", highlight: "productvideo's & campagnes", suffix: "." });
        }
        if (tool.id === "higgsfield" || tool.id === "heygen" || tool.id === "klingai" || tool.id === "synthesia") {
          score += 3;
        }
      } else if (audience === "creative") {
        if (tool.scores["cinematicBrandfilm"] === Rating.BEST) {
          score += 11;
          reasons.push({ prefix: "Uitstekend voor ", highlight: "cinematische brandfilms", suffix: "." });
        }
        if (tool.scores["multiShotStoryboard"] === Rating.BEST) {
          score += 7;
        }
      } else if (audience === "realestate") {
        if (tool.scores["vastgoedArch"] === Rating.BEST) {
          score += 15;
          reasons.push({ prefix: "Specialistisch in ", highlight: "vastgoed & architectuur", suffix: "." });
        }
      }

      return {
        tool,
        score,
        reasons: reasons.slice(0, 3)
      };
    }).sort((a, b) => b.score - a.score);
  };

  const recommendations = computeRecommendations();
  const topRecommendations = recommendations.slice(0, 3);

  const getRankLabel = (index: number) => {
    if (index === 0) return "Beste match";
    if (index === 1) return "Sterk alternatief";
    return "Goede optie";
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

  const objectiveLabel = CAPABILITIES.find((c) => c.key === objective)?.label;
  const actorsLabel =
    needsActors === "yes"
      ? "Sprekende avatars"
      : needsActors === "voiceover"
      ? "Voice-over / audio"
      : needsActors === "no"
      ? "Alleen beeld"
      : "";
  const techLabel =
    techPriority === "native_audio"
      ? "Native audio & SFX"
      : techPriority === "high_res_v2v"
      ? "4K / lange clips / V2V"
      : techPriority === "speed_style"
      ? "Stijl & snelle concepten"
      : "";
  const audienceLabel =
    audience === "creative"
      ? "Creatief / Brandfilm"
      : audience === "marketing"
      ? "Marketing & Ads"
      : audience === "corporate"
      ? "Bedrijfsleven (L&D)"
      : audience === "realestate"
      ? "Bouw & Vastgoed"
      : "";

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-8" id="wizard-section">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-semibold text-indigo-600 block mb-1">
            Interactieve Keuzehulp · Stap <span className="tabular-nums">{step}</span> van 5
          </span>
          <h2 className="text-xl font-display font-bold text-slate-900" id="wizard-title">
            Welke AI-videotool past bij jouw project?
          </h2>
        </div>
        {step > 1 && (
          <button
            onClick={resetWizard}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
            id="reset-wizard-btn"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Opnieuw beginnen</span>
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-8">
        <div
          className="bg-indigo-600 h-full transition-all duration-200"
          style={{ width: `${(step / 5) * 100}%` }}
          id="wizard-progress-bar"
        />
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-slate-700 font-semibold">Stap 1: Wat is het primaire doel van jouw video?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CAPABILITIES.map((cap) => (
              <button
                key={cap.key}
                onClick={() => {
                  setObjective(cap.key);
                  setStep(2);
                }}
                className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                  objective === cap.key
                    ? "border-indigo-600 bg-indigo-50/40"
                    : "border-slate-200 hover:border-slate-300 hover:bg-slate-50/70"
                }`}
                id={`wizard-objective-${cap.key}`}
              >
                <div className="font-semibold text-xs text-slate-900 mb-1">{cap.label}</div>
                <div className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{cap.description}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <p className="text-sm text-slate-700 font-semibold">Stap 2: Welke rol spelen spraak en menselijke presentatoren?</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            <button
              onClick={() => {
                setNeedsActors("yes");
                setStep(3);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                needsActors === "yes" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-actors-yes"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Sprekende avatars &amp; lip-sync</div>
              <p className="text-xs text-slate-500 leading-relaxed">Voor e-learning, presentaties, instructeurs en meertalige video-vertalingen.</p>
            </button>
            <button
              onClick={() => {
                setNeedsActors("voiceover");
                setStep(3);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                needsActors === "voiceover" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-actors-voiceover"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Voice-over, dialoog of SFX volstaat</div>
              <p className="text-xs text-slate-500 leading-relaxed">Voor commercials, productdemo&apos;s of verhalende scènes met ingebouwd geluid.</p>
            </button>
            <button
              onClick={() => {
                setNeedsActors("no");
                setStep(3);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                needsActors === "no" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-actors-no"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Alleen visuele beelden</div>
              <p className="text-xs text-slate-500 leading-relaxed">Audio wordt achteraf gemonteerd; focus ligt op cinematografie en stijl.</p>
            </button>
          </div>
          <div>
            <button onClick={() => setStep(1)} className="text-xs text-indigo-600 font-semibold hover:underline cursor-pointer" id="back-step-1">
              Vorige stap
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <p className="text-sm text-slate-700 font-semibold">Stap 3: Wat weegt technisch het zwaarst in jouw workflow?</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            <button
              onClick={() => {
                setTechPriority("native_audio");
                setStep(4);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                techPriority === "native_audio" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-tech-audio"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Alles-in-één audio &amp; video</div>
              <p className="text-xs text-slate-500 leading-relaxed">Geluidseffecten, muziek of spraak direct gesynchroniseerd tijdens het genereren.</p>
            </button>
            <button
              onClick={() => {
                setTechPriority("high_res_v2v");
                setStep(4);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                techPriority === "high_res_v2v" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-tech-v2v"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">4K HDR, lange clips &amp; V2V edit</div>
              <p className="text-xs text-slate-500 leading-relaxed">Maximale resolutie, 15–30s shots, cameracontrole of bestaande video restylen.</p>
            </button>
            <button
              onClick={() => {
                setTechPriority("speed_style");
                setStep(4);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                techPriority === "speed_style" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-tech-style"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Artistieke stijl &amp; snelheid</div>
              <p className="text-xs text-slate-500 leading-relaxed">Snelle conceptontwikkeling, visuele eenheid of URL-/script-naar-video agents.</p>
            </button>
          </div>
          <div>
            <button onClick={() => setStep(2)} className="text-xs text-indigo-600 font-semibold hover:underline cursor-pointer" id="back-step-2">
              Vorige stap
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-5">
          <p className="text-sm text-slate-700 font-semibold">Stap 4: Voor welk domein of doelgroep produceer je?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => {
                setAudience("creative");
                setStep(5);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                audience === "creative" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-audience-creative"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Creatief &amp; Brandfilm</div>
              <p className="text-xs text-slate-500 leading-relaxed">Hoogwaardige merkfilms, storyboards en artistieke producties.</p>
            </button>
            <button
              onClick={() => {
                setAudience("marketing");
                setStep(5);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                audience === "marketing" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-audience-marketing"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Marketing &amp; E-commerce</div>
              <p className="text-xs text-slate-500 leading-relaxed">Productads, social campagnes, A/B-varianten en demo&apos;s.</p>
            </button>
            <button
              onClick={() => {
                setAudience("corporate");
                setStep(5);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                audience === "corporate" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-audience-corporate"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Bedrijfsleven (L&amp;D)</div>
              <p className="text-xs text-slate-500 leading-relaxed">E-learning, onboarding, interne communicatie en klantsupport.</p>
            </button>
            <button
              onClick={() => {
                setAudience("realestate");
                setStep(5);
              }}
              className={`p-5 rounded-xl border text-left transition-colors cursor-pointer ${
                audience === "realestate" ? "border-indigo-600 bg-indigo-50/40" : "border-slate-200 hover:border-indigo-400"
              }`}
              id="wizard-audience-realestate"
            >
              <div className="font-bold text-sm text-slate-900 mb-1">Bouw &amp; Vastgoed</div>
              <p className="text-xs text-slate-500 leading-relaxed">Architectuurweergaven, interieur-walkthroughs en projectontwikkeling.</p>
            </button>
          </div>
          <div>
            <button onClick={() => setStep(3)} className="text-xs text-indigo-600 font-semibold hover:underline cursor-pointer" id="back-step-3">
              Vorige stap
            </button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-600 rounded-lg text-white shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-slate-900">Top 3 aanbevolen platforms</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {[objectiveLabel, actorsLabel, techLabel, audienceLabel].filter(Boolean).join(" · ")}
                </p>
              </div>
            </div>

            <button
              onClick={() => onCompareTopTools(topRecommendations.map((r) => r.tool.id))}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              id="wizard-compare-top3-btn"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Vergelijk deze top 3</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topRecommendations.map((rec, i) => (
              <div
                key={rec.tool.id}
                className={`bg-white border rounded-xl p-5 flex flex-col justify-between transition-colors ${
                  i === 0 ? "border-indigo-500 ring-1 ring-indigo-500/20" : "border-slate-200"
                }`}
                id={`wizard-result-${rec.tool.id}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 text-xs">
                    <span className={`font-bold ${getLayerTextClass(rec.tool.layer)}`}>
                      {rec.tool.layer} · {rec.tool.layerDetail}
                    </span>
                    <span className={`font-semibold ${i === 0 ? "text-indigo-700" : "text-slate-500"}`}>
                      {getRankLabel(i)}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-base text-slate-900">{rec.tool.name}</h4>
                  <p className="text-[11px] font-mono text-slate-500 mt-1 tabular-nums">
                    {rec.tool.latestModel} · {rec.tool.maxResolution} · {rec.tool.maxDuration}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3 mb-4">
                    {rec.reasons.length > 0 ? (
                      rec.reasons.map((r, idx) => (
                        <li key={idx} className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5">
                          <span className="text-indigo-600 font-bold">•</span>
                          <span>
                            {r.prefix}
                            <strong className="text-slate-900 font-semibold">{r.highlight}</strong>
                            {r.suffix}
                          </span>
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-slate-600 leading-relaxed">
                        Sluit goed aan bij de geselecteerde werkwijze.
                      </li>
                    )}
                  </ul>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => onSelectTool(rec.tool)}
                    className="w-full flex items-center justify-center gap-1.5 text-xs text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-semibold py-2 px-4 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Details bekijken</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={rec.tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-1 text-xs text-slate-500 hover:text-slate-800 py-1.5 transition-colors"
                  >
                    <span>Website openen</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-between items-center">
            <button onClick={() => setStep(4)} className="text-xs text-slate-500 hover:text-indigo-600 font-semibold cursor-pointer" id="back-step-4">
              Vorige stap
            </button>
            <button
              onClick={resetWizard}
              className="text-xs text-indigo-600 font-semibold hover:underline cursor-pointer"
              id="wizard-restart-final"
            >
              Andere criteria testen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
