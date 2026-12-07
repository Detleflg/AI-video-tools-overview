/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Rating {
  BEST = "BEST", // ✅ Beste fit
  OK = "OK",     // ◯ Kan / Ondersteunend
  NONE = "NONE"  // — Niet bedoeld daarvoor
}

export enum ToolLayer {
  REGISSEUR = "Regisseur",     // Tag: regisseur (Blue)
  PERFORMANCE = "Performance", // Tag: performance (Orange)
  CREATIEF = "Creatief"        // Tag: creatief (Green)
}

export interface CapabilityDetails {
  key: string;
  label: string;
  description: string;
}

export interface Tool {
  id: string;
  name: string;
  url: string;
  layer: ToolLayer;
  layerDetail: string; // e.g., "interactieve studio", "AI production hub", etc.
  latestModel: string;
  maxDuration: string;
  maxResolution: string;
  hasNativeAudio: boolean;
  audioSummary: string;
  updateSummary: string;
  scores: Record<string, Rating>;
  pros: string[];
  cons: string[];
  description: string;
}
