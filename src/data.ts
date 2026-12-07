/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tool, ToolLayer, Rating, CapabilityDetails } from "./types";

export const CAPABILITIES: CapabilityDetails[] = [
  {
    key: "productAdsDemo",
    label: "Product / Ads / Demo",
    description: "Creëren van gelikte productpresentaties, commerciële video's en dynamic ads."
  },
  {
    key: "cinematicBrandfilm",
    label: "Cinematic Brandfilm",
    description: "Hoogwaardige filmische beelden, sfeervolle cinematografie en artistieke visuals."
  },
  {
    key: "multiShotStoryboard",
    label: "Multi-shot Storyboard",
    description: "Multi-shot continuïteit, het bewaren van personages of locaties over meerdere opnames heen."
  },
  {
    key: "talkingHeadActors",
    label: "Talking-head / Actors",
    description: "Sprekende avatars, lip-synchronisatie en natuurgetrouwe menselijke presentaties."
  },
  {
    key: "audioVoMusic",
    label: "Audio / VO / Music",
    description: "Ingebouwde voice-overs, soundscapes, geluidseffecten (SFX) en muziekscores."
  },
  {
    key: "vastgoedArch",
    label: "Vastgoed / Arch",
    description: "Architecturale weergaven, realistische walk-throughs en 3D-ruimtelijke simulaties."
  },
  {
    key: "supportHowTo",
    label: "Support / How-to",
    description: "Uitlegvideo's, handleidingen en instructiecontent met behulp van AI presentatoren."
  },
  {
    key: "trainingLd",
    label: "Training (L&D)",
    description: "Interactieve e-learning modules, compliance trainingen en onboarding video's op schaal."
  },
  {
    key: "videoToVideoRestyle",
    label: "Video-to-Video Restyle",
    description: "Bestaande videobeelden omzetten naar een andere artistieke stijl of geanimeerde look."
  }
];

export const TOOLS_DATA: Tool[] = [
  {
    id: "google-flow-veo",
    name: "Google Flow (Omni Flash 1.2 / Veo 3.1)",
    url: "https://flow.google/",
    layer: ToolLayer.REGISSEUR,
    layerDetail: "interactieve studio",
    latestModel: "Omni Flash 1.2 & Veo 3.1 Lite",
    maxDuration: "15 sec",
    maxResolution: "4K (Omni) / 720p (Lite)",
    hasNativeAudio: true,
    audioSummary: "48kHz native dialoog, SFX & muziek",
    updateSummary: "Veo 3.1 Fast/Quality uitgefaseerd; Omni Flash 1.2 nu standaard met 15s clips, Ingredients to Video en in-video editing.",
    description: "Google's AI-videostudio draait eind 2026 op Omni Flash 1.2 als standaardmodel (tot 15s, 4K en native 48kHz audio) naast Veo 3.1 Lite voor snelle 720p-drafts. Biedt 'Ingredients to Video', start/end-frame controle, native 9:16 en non-destructieve in-video editing.",
    pros: [
      "Omni Flash 1.2 combineert 15s clips met native 48kHz dialoog, SFX en muziek",
      "Ingredients to Video en Start/End Frames zorgen voor sterke karakter- en scèneconsistentie",
      "Ingebouwde in-video editing (objecten verwijderen/toevoegen en camerasturing zonder hergenereren)"
    ],
    cons: [
      "Veo 3.1 Fast en Quality zijn uit Flow uitgefaseerd; Veo 3.1 Lite is beperkt tot 720p",
      "Geavanceerde talking-head avatars blijven minder flexibel dan gespecialiseerde avatar-platforms"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.BEST,
      multiShotStoryboard: Rating.BEST,
      talkingHeadActors: Rating.OK,
      audioVoMusic: Rating.BEST,
      vastgoedArch: Rating.BEST,
      supportHowTo: Rating.OK,
      trainingLd: Rating.OK,
      videoToVideoRestyle: Rating.BEST
    }
  },
  {
    id: "artlist-studio",
    name: "Artlist Studio (AI Toolkit)",
    url: "https://artlist.io/studio",
    layer: ToolLayer.REGISSEUR,
    layerDetail: "AI production hub",
    latestModel: "Artlist Original 1.0 + Multi-model",
    maxDuration: "30 sec (tijdlijn)",
    maxResolution: "4K (modelafhankelijk)",
    hasNativeAudio: true,
    audioSummary: "AI-voice-overs, SFX & gelicenseerde muziek",
    updateSummary: "Uitgebreid met het eigen Artlist Original 1.0 model, AI Toolkit-tijdlijn en integratie van Kling, Veo, Seedance en Luma Ray.",
    description: "Uitgegroeid tot een compleet multi-model productieplatform met de AI Toolkit, het eigen Artlist Original 1.0 beeldmodel en integraties van o.a. Kling, Veo, Seedance en Luma Ray. Combineert 30s multi-shot tijdlijnen direct met AI-voice-overs en gelicenseerde muziek.",
    pros: [
      "Multi-model hub met Kling, Veo, Seedance, Luma Ray én eigen Artlist Original 1.0 model",
      "Geautomatiseerde AI-voice-overs, SFX en legendarische gelicenseerde muziek op één tijdlijn",
      "Multi-shot storyboards tot 30 seconden met start/end-frame overgangen voor editors"
    ],
    cons: [
      "Volledige AI Toolkit-bundel is prijzig voor kleine zelfstandigen of incidenteel gebruik",
      "Sterker als productie-aggregator dan voor diepgaande eigen avatar- of lip-sync-training"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.BEST,
      multiShotStoryboard: Rating.BEST,
      talkingHeadActors: Rating.BEST,
      audioVoMusic: Rating.BEST,
      vastgoedArch: Rating.BEST,
      supportHowTo: Rating.OK,
      trainingLd: Rating.OK,
      videoToVideoRestyle: Rating.OK
    }
  },
  {
    id: "higgsfield",
    name: "Higgsfield (Cinema Studio)",
    url: "https://higgsfield.ai",
    layer: ToolLayer.REGISSEUR,
    layerDetail: "cinema studio",
    latestModel: "Cinema Studio + Multi-model Arena",
    maxDuration: "15–30 sec",
    maxResolution: "4K (via gekoppelde modellen)",
    hasNativeAudio: true,
    audioSummary: "Ondersteunend via gekoppelde modellen",
    updateSummary: "Cinema Studio met virtuele camera/lensregie, Soul ID & Elements voor merkconsistentie en uitgebreide Video-to-Video ad-tools.",
    description: "Productieplatform rondom Cinema Studio, waarin makers camerabody's, lenzen, diafragma en belichting regisseren naast een multi-model engine (o.a. Kling, Veo, Seedance). Soul ID, Elements en Video-to-Video maken strakke advertentie- en productvarianten mogelijk.",
    pros: [
      "Cinema Studio biedt nauwkeurige regie over camera's, lenzen, belichting en fysica",
      "Soul ID en Elements waarborgen identieke karakters en producten over meerdere cuts",
      "Sterke Video-to-Video workflows voor snelle advertentievarianten en product-swaps"
    ],
    cons: [
      "Minder gericht op zelfstandige studio-audio of lange praatvideo's",
      "Veel keuzemogelijkheden (multi-model & Arena) vragen enige gewenning"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.BEST,
      multiShotStoryboard: Rating.BEST,
      talkingHeadActors: Rating.OK,
      audioVoMusic: Rating.OK,
      vastgoedArch: Rating.BEST,
      supportHowTo: Rating.OK,
      trainingLd: Rating.OK,
      videoToVideoRestyle: Rating.BEST
    }
  },
  {
    id: "klingai",
    name: "Kling 4.0 / O3",
    url: "https://klingai.com",
    layer: ToolLayer.REGISSEUR,
    layerDetail: "4K HDR platform",
    latestModel: "Kling 4.0 / 4.0 Flash & O3",
    maxDuration: "30 sec (single-pass)",
    maxResolution: "Native 4K 10-bit HDR",
    hasNativeAudio: true,
    audioSummary: "Native audio, SFX, dialoog & lip-sync",
    updateSummary: "Opgeschaald naar Kling 4.0 met native 4K 10-bit HDR, 30s single-pass clips, Omni Reference (15 refs) en Flash API.",
    description: "Met Kling 4.0 (eind 2026) en het O3-ecosysteem levert Kuaishou single-pass clips van 3 tot 30 seconden in native 4K en 10-bit HDR. Ondersteunt tot 15 gemengde referenties (beeld, video, stem), AI Director multi-shot storyboards en native audio met lip-sync.",
    pros: [
      "Native 4K-resolutie met 10-bit HDR en clips tot 30 seconden in één generatie",
      "Omni Reference met tot 10 keyframes en 15 gemengde referenties voor topconsistentie",
      "Ingebouwde audio-, dialoog- en lip-sync-synthese plus snelle Kling 4.0 Flash API"
    ],
    cons: [
      "4K HDR-renders verbruiken aanzienlijk meer credits dan 720p/1080p drafts",
      "Enterprise L&D-functies zoals LMS-koppelingen of interactieve quizzen ontbreken"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.BEST,
      multiShotStoryboard: Rating.BEST,
      talkingHeadActors: Rating.OK,
      audioVoMusic: Rating.BEST,
      vastgoedArch: Rating.BEST,
      supportHowTo: Rating.OK,
      trainingLd: Rating.OK,
      videoToVideoRestyle: Rating.BEST
    }
  },
  {
    id: "runway",
    name: "Runway (Gen‑4.5 & Aleph 2.0)",
    url: "https://runwayml.com",
    layer: ToolLayer.REGISSEUR,
    layerDetail: "gen + Aleph V2V",
    latestModel: "Gen-4.5 & Aleph 2.0",
    maxDuration: "10 sec (Gen-4.5) / 30 sec (Aleph)",
    maxResolution: "1080p",
    hasNativeAudio: false,
    audioSummary: "Alleen behoud van bron-audio in Aleph V2V",
    updateSummary: "Toevoeging van Aleph 2.0 voor 30s in-context video-to-video bewerking (relighting/swaps) en integratie van externe modellen.",
    description: "Combineert het vlaggenschip Gen-4.5 (filmische T2V/I2V wereldmodellen en camerapaden) met Aleph 2.0 voor in-context video-to-video bewerking tot 30 seconden. Ideaal om bestaand beeldmateriaal te herbelichten, objecten te vervangen of stijlen om te zetten met behoud van originele audio.",
    pros: [
      "Aleph 2.0 biedt uiterst precieze video-to-video bewerking (relighting, swaps) tot 30s met behoud van audio",
      "Gen-4.5 blinkt uit in fysisch realisme, eerste-frame anchoring en geavanceerde camerapaden",
      "Ondersteunt nu ook externe topmodellen binnen dezelfde Runway-werkomgeving"
    ],
    cons: [
      "Gen-4.5 zelf genereert nog steeds geen native gesynchroniseerde audio bij tekst-naar-video",
      "Creditverbruik kan bij veel hergeneraties en 1080p-exports snel oplopen"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.BEST,
      multiShotStoryboard: Rating.BEST,
      talkingHeadActors: Rating.NONE,
      audioVoMusic: Rating.NONE,
      vastgoedArch: Rating.OK,
      supportHowTo: Rating.OK,
      trainingLd: Rating.NONE,
      videoToVideoRestyle: Rating.BEST
    }
  },
  {
    id: "seedance",
    name: "Seedance 2.5",
    url: "https://seedance.ai",
    layer: ToolLayer.REGISSEUR,
    layerDetail: "multimodaal video",
    latestModel: "Seedance 2.5",
    maxDuration: "30 sec (single-pass)",
    maxResolution: "1080p+ HD",
    hasNativeAudio: true,
    audioSummary: "Simultane frame-accurate dialoog & SFX",
    updateSummary: "Upgrade van 2.0 naar 2.5 met simultane audio-videosynthese, 30s clips, tientallen referenties en timestamp-bewerking.",
    description: "ByteDance's actieve vlaggenschip (opvolger van 2.0) genereert video en geluid volledig simultaan tot 30 seconden per pass. Accepteert tientallen beeld-, video- en audioreferenties tegelijk en ondersteunt nauwkeurige timestamp-level bewerkingen.",
    pros: [
      "Simultane audio-videosynthese met frame-nauwkeurige SFX, omgevingsgeluid en dialoog",
      "Clips tot 30 seconden met tientallen multimodale referenties en timestamp-bewerking",
      "Uitmuntend in complexe fysica, groepsbewegingen en snelle social-ad workflows"
    ],
    cons: [
      "Minder geschikt voor statische bedrijfspresentaties of LMS-trainingen",
      "Regionale beschikbaarheid en auteursrechtelijke beperkingen verschillen per markt"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.BEST,
      multiShotStoryboard: Rating.BEST,
      talkingHeadActors: Rating.OK,
      audioVoMusic: Rating.BEST,
      vastgoedArch: Rating.OK,
      supportHowTo: Rating.NONE,
      trainingLd: Rating.NONE,
      videoToVideoRestyle: Rating.OK
    }
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs (ElevenCreative Flows)",
    url: "https://elevenlabs.io/video",
    layer: ToolLayer.PERFORMANCE,
    layerDetail: "Flows / voice / lip-sync",
    latestModel: "ElevenCreative Flows & Eleven v4",
    maxDuration: "100 min audio / multi-track video",
    maxResolution: "Afhankelijk van video-node (tot 4K)",
    hasNativeAudio: true,
    audioSummary: "Wereldtop voice-over, klonen, SFX & muziek",
    updateSummary: "Getransformeerd naar ElevenCreative Flows: node-canvas met 50+ beeld-/videomodellen, Eleven v4 (100k tekens) en Flows Agent.",
    description: "Getransformeerd van spraakspecialist naar ElevenCreative Flows: een oneindig node-canvas dat meer dan 50 externe beeld- en videomodellen koppelt aan Eleven v4 (tot 100.000 tekens audio), muziek, SFX en multi-track tijdlijnmontage.",
    pros: [
      "ElevenCreative Flows orkestreert 50+ beeld-/videomodellen, voice-overs, muziek en lip-sync in één canvas",
      "Eleven v4 levert ongeëvenaarde meertalige stemmen, emotiecontrole en tot 100 min audio per API-call",
      "Conversationele Flows Agent en HeyGen-avatar-integratie versnellen complete videopijplijnen"
    ],
    cons: [
      "Videokwaliteit in Flows hangt deels af van de gekoppelde externe videomodellen",
      "Uitgebreide node-workflows en grootschalig audiogebruik drijven creditkosten op"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.OK,
      multiShotStoryboard: Rating.OK,
      talkingHeadActors: Rating.BEST,
      audioVoMusic: Rating.BEST,
      vastgoedArch: Rating.NONE,
      supportHowTo: Rating.BEST,
      trainingLd: Rating.BEST,
      videoToVideoRestyle: Rating.OK
    }
  },
  {
    id: "heygen",
    name: "HeyGen (Avatar 6 & Video Agent)",
    url: "https://heygen.com",
    layer: ToolLayer.PERFORMANCE,
    layerDetail: "avatars / Video Agent",
    latestModel: "Avatar 6 & HyperFrames",
    maxDuration: "30 min (single-pass)",
    maxResolution: "Native 2K",
    hasNativeAudio: true,
    audioSummary: "Stembehoud, dubbing & foneem-lip-sync",
    updateSummary: "Avatar 6 (2K, micro-expressies), single-pass video's tot 30 minuten, Video Podcast App en URL-to-Video via HyperFrames.",
    description: "Met Avatar 6 (2K-resolutie en scriptgestuurde micro-expressies), single-pass video's tot 30 minuten en de nieuwe Video Agent + HyperFrames (URL-naar-video met motion graphics) zet HeyGen de standaard voor persoonlijke en schaalbare zakelijke video's.",
    pros: [
      "Avatar 6 levert 2K-realisme met contextbewuste handgebaren en 84,4% gelijkenisscore in blindtests",
      "Single-pass pratende video's tot 30 minuten én tweepersoons Video Podcast App",
      "Video Agent & HyperFrames bouwen complete product- en uitlegvideo's vanaf één prompt of URL"
    ],
    cons: [
      "Minder geschikt voor volledig vrije filmische scènes zonder presentator",
      "Intensief gebruik van 2K Avatar 6 en lange renders blijft relatief kostbaar"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.NONE,
      multiShotStoryboard: Rating.NONE,
      talkingHeadActors: Rating.BEST,
      audioVoMusic: Rating.BEST,
      vastgoedArch: Rating.NONE,
      supportHowTo: Rating.BEST,
      trainingLd: Rating.BEST,
      videoToVideoRestyle: Rating.NONE
    }
  },
  {
    id: "synthesia",
    name: "Synthesia (Syren & Enterprise)",
    url: "https://synthesia.io",
    layer: ToolLayer.PERFORMANCE,
    layerDetail: "training / Syren agent",
    latestModel: "Synthesia Syren & Interactive Avatars",
    maxDuration: "Lange modules / real-time sessies",
    maxResolution: "Full HD / Enterprise studio",
    hasNativeAudio: true,
    audioSummary: "Meertalige voice-overs, dubbing & live chat",
    updateSummary: "Syren prompt-to-video agent (met Seedance-scènes), natieve ChatGPT/Claude-apps, interactieve avatars en Frame Markups.",
    description: "Het enterprise L&D-platform is uitgebreid met Synthesia Syren (prompt-to-video agent met Seedance-scènes voor product- en marketingvideo's), directe integraties in ChatGPT en Claude, interactieve conversatie-avatars en Frame Markups.",
    pros: [
      "Syren-agent zet PDF's, decks of prompts direct om in complete product-, explainers- en merkvideo's",
      "Natieve ChatGPT- en Claude-integratie plus collaboratieve Frame Markups versnellen feedback",
      "Interactieve real-time avatars en robuuste enterprise-beveiliging voor L&D en support"
    ],
    cons: [
      "Minder fijnmazige cameraregeling dan pure regie-studios zoals Kling of Runway",
      "Geavanceerde Syren- en dubbingworkflows vragen om hogere Pro/Enterprise-abonnementen"
    ],
    scores: {
      productAdsDemo: Rating.BEST,
      cinematicBrandfilm: Rating.OK,
      multiShotStoryboard: Rating.NONE,
      talkingHeadActors: Rating.BEST,
      audioVoMusic: Rating.BEST,
      vastgoedArch: Rating.NONE,
      supportHowTo: Rating.BEST,
      trainingLd: Rating.BEST,
      videoToVideoRestyle: Rating.NONE
    }
  },
  {
    id: "midjourney",
    name: "Midjourney (V8.2 & Video)",
    url: "https://midjourney.com",
    layer: ToolLayer.CREATIEF,
    layerDetail: "V8.2 image + video",
    latestModel: "Midjourney V8.2 & Edit Model",
    maxDuration: "5 sec (verlengbaar)",
    maxResolution: "Native 2K HD (image) / HD video",
    hasNativeAudio: false,
    audioSummary: "Geen audio / spraak",
    updateSummary: "V8.2 (5x sneller, 2K HD), nieuw Edit Model voor stijl-/karakterbehoud en web-animatie (--motion, --loop, --end).",
    description: "Met V8.2 (tot 5x sneller en native 2K HD), het nieuwe Edit Model voor uniforme stijl- en karakterconsistentie en de web-based Animate-functie (--motion, --loop, --end en clip-extensies) koppelt Midjourney haar iconische esthetiek aan bruikbare videobeweging.",
    pros: [
      "V8.2 levert native 2K HD-kwaliteit, sterke tekstweergave en 'Thinking Mode' voor prompt-precisie",
      "Nieuwe Edit Model vereenvoudigt karakterbehoud, regionale aanpassingen en restyling",
      "Geïntegreerde web-animatie (--motion low/high, --end, verlengbare clips) behoudt de artistieke stijl"
    ],
    cons: [
      "Geen ingebouwde spraak, dialoog, audio of lip-sync",
      "Videoclips zijn vooral sterk als startpunt of esthetische scène, minder voor complexe 30s actie"
    ],
    scores: {
      productAdsDemo: Rating.OK,
      cinematicBrandfilm: Rating.BEST,
      multiShotStoryboard: Rating.BEST,
      talkingHeadActors: Rating.NONE,
      audioVoMusic: Rating.NONE,
      vastgoedArch: Rating.OK,
      supportHowTo: Rating.NONE,
      trainingLd: Rating.NONE,
      videoToVideoRestyle: Rating.OK
    }
  }
];
