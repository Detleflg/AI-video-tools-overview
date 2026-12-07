AI Video Landschap Matrix

Een interactieve webapplicatie van Waisheid voor het objectief vergelijken en selecteren van zakelijke AI-videoplatforms.  
Stand: december 2026 · Versie: 5.0

***
Overzicht

Het aanbod aan generatieve AI-videotools is eind 2026 verschoven van losse videoclips naar native 4K-audio, multi-shot storyboards en agent-gedreven videoproductie. Deze webapp brengt 10 toonaangevende AI-videoplatforms gestructureerd in kaart aan de hand van 3 strategische lagen, 9 zakelijke use cases en actuele technische specificaties (model, maximale clipduur, resolutie en audio/lip-sync).

***
Functionaliteiten

Interactieve Matrix (InteractiveMatrix.tsx)
Filteren op strategische laag (Regisseur, Performance, Creatief), use case, minimale fit-score en ondersteuning voor native audio/voice.
Vrij zoeken op toolnaam, modelnaam, omschrijving of update.
Directe weergave van maximale resolutie en clipduur per platform, plus snelle toggles om tot 3 tools te selecteren voor de vergelijker.
Directe Vergelijker (Compare.tsx)
Maximaal 3 platforms naast elkaar vergelijken op technische specificaties, de belangrijkste update van december 2026, alle 9 use cases, pluspunten en aandachtspunten.
Voorzien van snelle voorselecties (Regisseurs Top 3, Video-to-Video & Edit, Avatars & L&D, All-in-One Studio) en een schakelaar om alleen verschillen te tonen.
Keuzehulp Wizard (Wizard.tsx)
4-staps adviesmodule op basis van videodoel, rol van spraak/avatars, technische workflowprioriteit (native audio, 4K/V2V of snelheid/stijl) en domein (Creatief, Marketing & E-commerce, Bedrijfsleven L&D, Bouw & Vastgoed).
Berekent een top 3-aanbeveling met onderbouwing en een knop om de top 3 direct in de Vergelijker te openen.
Detailprofiel (DetailModal.tsx)
Uitgebreid profiel per platform met actueel model, clipduur, resolutie, audio-ondersteuning, de update van december 2026, plus-/minpunten, use case-scores en een directe link naar de website of vergelijker.

***
De 3 Strategische Lagen & 10 Platforms

Laag	Platforms	Focus
Regisseur	Google Flow (Omni Flash 1.2 / Veo 3.1), Artlist Studio (AI Toolkit), Higgsfield (Cinema Studio), Kling 4.0 / O3, Runway (Gen‑4.5 & Aleph 2.0), Seedance 2.5	Volledige scènegeneratie, multi-shot storyboards, 4K-output, cameracontrole en video-to-video bewerking
Performance	ElevenLabs (ElevenCreative Flows), HeyGen (Avatar 6 & Video Agent), Synthesia (Syren & Enterprise)	Sprekende avatars, lip-sync, meertalige voice-overs, interactieve agents en L&D-video's
Creatief	Midjourney (V8.2 & Video)	Artistieke beeldkwaliteit, Edit Model voor stijlconsistentie en web-animatie
	***
Beoordeelde Use Cases & Scoresysteem

Elke tool wordt beoordeeld met drie niveaus:
✓ Beste fit — Het platform blinkt uit voor deze toepassing.
○ Ondersteunend — Bruikbaar als onderdeel van de workflow of voor basisresultaten.
— Niet bedoeld — Het platform is hier niet voor ontworpen.

De 9 use cases:
Product / Ads / Demo
Cinematic Brandfilm
Multi-shot Storyboard
Talking-head / Actors
Audio / VO / Music
Vastgoed / Arch
Support / How-to
Training (L&D)
Video-to-Video Restyle

***
Tech Stack

Framework: React 19 + TypeScript + Vite 6
Styling: Tailwind CSS v4 (@tailwindcss/vite)
Animaties & Iconen: Motion (motion/react) en Lucide React (lucide-react)
Typografie: Plus Jakarta Sans, DM Sans en JetBrains Mono

***
Projectstructuur

├── index.html                    # HTML-entry met paginatitel en taalinstelling
├── metadata.json                 # App-metadata
├── package.json                  # Dependencies en npm-scripts
├── vite.config.ts                # Vite + Tailwind configuratie
└── src/
    ├── main.tsx                  # React root mount
    ├── index.css                 # Tailwind v4 import en font-thema
    ├── types.ts                  # TypeScript-enums en Tool-interface
    ├── data.ts                   # Dataset met 10 AI-videoplatforms & 9 use cases
    ├── App.tsx                   # Hoofdlay-out, navigatie en gedeelde state
    └── components/
        ├── InteractiveMatrix.tsx # Filterbare en doorzoekbare matrix-tabel
        ├── Compare.tsx           # Zij-aan-zij vergelijker (max. 3 tools)
        ├── Wizard.tsx            # 4-staps keuzehulp
        └── DetailModal.tsx       # Detailvenster per platform

***
Lokaal draaien & bouwen

Vereist Node.js (v20+ aanbevolen).

# Dependencies installeren
npm install

# Ontwikkelserver starten (poort 3000)
npm run dev

# TypeScript-controle uitvoeren
npm run lint

# Productiebuild genereren in dist/
npm run build

***
Licentie

Broncode gelicentieerd onder Apache-2.0.  
© 2026 Waisheid — werk wijzer met AI.
