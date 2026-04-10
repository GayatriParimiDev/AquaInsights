<div align="center">

<img src="https://img.icons8.com/fluency/100/water.png" alt="Aqua Insights Logo" width="90" />

# 🌊 Aqua Insights

### _An AI-Driven Unified Data Platform for Oceanographic, Fisheries, and Molecular Biodiversity Insights_

[![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Genkit](https://img.shields.io/badge/Google_Genkit-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://firebase.google.com/docs/genkit)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

**Aqua Insights** bridges the gap between complex marine datasets and actionable scientific knowledge — all powered by Google's Gemini AI.

[🚀 Live Demo](https://aqua-insights.vercel.app) · [🐛 Report Bug](https://github.com/GayatriParimiDev/AquaInsights/issues) · [💡 Request Feature](https://github.com/GayatriParimiDev/AquaInsights/issues)

</div>

---

## 📸 Screenshots

### Landing Page
> A cinematic, full-viewport hero section with an ocean backdrop that immediately communicates the platform's purpose — connecting researchers to the intelligence of the sea.

![Landing Page — Aqua Insights hero with ocean background](https://raw.githubusercontent.com/GayatriParimiDev/AquaInsights/main/public/screenshots/landing.png)

---

### Cross-Domain Correlation Analysis _(AI-Powered)_
> Select from curated oceanographic and biodiversity datasets, define your research focus, and let Gemini AI surface hidden correlations between ocean parameters, fish distribution, and ecosystem health — in seconds.

![Cross-Domain Correlation Analysis dashboard](https://raw.githubusercontent.com/GayatriParimiDev/AquaInsights/main/public/screenshots/correlation.png)

---

### Otolith Visualizer
> An interactive morphometrics tool that renders a real-time SVG model of a fish otolith. Adjust sliders for length, width, and growth rings to simulate how these characteristics change across species and age classes — paired with a reference image for direct comparison.

![Otolith Visualizer with interactive sliders and reference image](https://raw.githubusercontent.com/GayatriParimiDev/AquaInsights/main/public/screenshots/otolith.png)

---

### Interactive Ocean Viewer
> A stunning, annotated ocean viewer displaying biodiversity hotspots, temperature anomalies, and ecosystem points of interest as interactive markers over high-resolution ocean imagery.

![Interactive Ocean Viewer with biodiversity hotspot markers](https://raw.githubusercontent.com/GayatriParimiDev/AquaInsights/main/public/screenshots/ocean-viewer.png)

---

## 🌟 Overview

Marine science suffers from severe **data fragmentation** — oceanographic data, fisheries records, eDNA sequences, and taxonomic databases are siloed across dozens of incompatible systems. Researchers waste weeks manually correlating datasets that should speak to each other automatically.

**Aqua Insights solves this** by providing a unified, AI-augmented platform where:
- Datasets are aggregated and made queryable in one place
- Google's Gemini 2.5 Flash performs cross-domain analysis on demand
- Visualizations make complex data intuitively understandable
- Species identification and article generation reduce manual research overhead

Whether you're a **marine biologist**, **fisheries manager**, **conservation policymaker**, or a **citizen scientist** — Aqua Insights gives you the tools of a research lab in a browser tab.

---

## ✨ Key Features

### 🌍 Interactive Ocean Viewer
Explore the ocean through a richly annotated, high-resolution viewer. Green interactive markers pinpoint biodiversity hotspots, temperature anomaly zones, and sampling sites. Click any marker to surface contextual data about that region — species counts, recent temperature readings, or eDNA signals.

### 🔬 AI Cross-Domain Correlation Analysis _(Powered by Gemini)_
The flagship feature. Select from a curated library of:
- **Oceanographic datasets** — Temperature Data, Salinity Data, Nutrient Data
- **Biodiversity datasets** — Fish Abundance Data, Species Richness Data, Plankton Biomass Data

Then type a natural-language **Research Focus** (e.g., _"Impact of rising sea temperatures on coastal fish populations"_) and click **Run AI Analysis**. Gemini 2.5 Flash runs a statistical correlation analysis, identifies significant relationships, and returns structured insights — in plain language.

> This feature replaces what would typically be weeks of manual data preparation and statistical modelling.

### 🐟 Otolith Visualizer
Otoliths (fish ear stones) are the primary tool marine biologists use to determine fish age and growth history. This interactive visualizer:
- Renders a **real-time SVG model** of an otolith with accurate growth ring geometry
- Exposes sliders for **Length (mm)**, **Width (mm)**, and **Growth Ring count**
- Displays a **reference image** of the species alongside the model for direct morphometric comparison
- Updates the model in real-time as sliders are adjusted

This tool accelerates the otolith reading process and is useful for training junior researchers.

### 🧬 AI Taxonomic Assistant _(Powered by Gemini)_
Describe the physical characteristics of an unknown marine organism in natural language — coloration, fin morphology, body shape, habitat depth — and the Taxonomic Assistant returns:
- Full **taxonomic classification** (Kingdom → Species)
- Suggested **common names**
- **Likely geographic range** and habitat
- Links to further research

No specimen required. Just describe what you see.

### 📰 AI Ocean Articles Generator _(Powered by Gemini)_
Stay current with ocean science without trawling through academic journals. Enter any marine science topic and receive a full, well-structured article written by Gemini — covering recent discoveries, ecological significance, and research frontiers. Topics can be as broad as _"deep-ocean creatures"_ or as specific as _"bioluminescence in the mesopelagic zone."_

---

## 🛠️ Technology Stack

### Core Framework & Language

| Technology | Version | Purpose |
|---|---|---|
| <img src="https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white" height="22"/> **Next.js** | 15.3.3 | Full-stack React framework with App Router, Server Actions, and SSR/SSG |
| <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black" height="22"/> **React** | 18.3.1 | Component-based UI library |
| <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" height="22"/> **TypeScript** | 5.x | Strict type safety across the entire codebase |

### Styling & UI

| Technology | Version | Purpose |
|---|---|---|
| <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" height="22"/> **Tailwind CSS** | 3.4.1 | Utility-first CSS framework for rapid UI development |
| <img src="https://img.shields.io/badge/shadcn%2Fui-000000?logo=shadcnui&logoColor=white" height="22"/> **ShadCN UI** | Latest | Accessible, composable component library built on Radix UI primitives |
| <img src="https://img.shields.io/badge/Radix_UI-161618?logo=radix-ui&logoColor=white" height="22"/> **Radix UI** | Various | Headless, accessible UI primitives (Dialog, Slider, Checkbox, Tooltip, etc.) |
| <img src="https://img.shields.io/badge/Lucide-F56565?logo=lucide&logoColor=white" height="22"/> **Lucide React** | 0.475 | Beautiful, consistent open-source icon set |

### AI & Generative Intelligence

| Technology | Version | Purpose |
|---|---|---|
| <img src="https://img.shields.io/badge/Google_Genkit-4285F4?logo=google&logoColor=white" height="22"/> **Google Genkit** | 1.14.1 | AI orchestration framework for defining flows, prompts, and tools |
| <img src="https://img.shields.io/badge/Gemini_2.5_Flash-8E75B2?logo=google-gemini&logoColor=white" height="22"/> **Gemini 2.5 Flash** | Latest | Google's fast, multimodal LLM — used for all AI features |
| <img src="https://img.shields.io/badge/@genkit--ai/googleai-4285F4?logo=google&logoColor=white" height="22"/> **@genkit-ai/googleai** | 1.14.1 | Genkit plugin connecting flows to Google AI models |

### Forms, Validation & Data

| Technology | Version | Purpose |
|---|---|---|
| <img src="https://img.shields.io/badge/React_Hook_Form-EC5990?logo=reacthookform&logoColor=white" height="22"/> **React Hook Form** | 7.54.2 | Performant, flexible form management |
| <img src="https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white" height="22"/> **Zod** | 3.24.2 | TypeScript-first schema declaration and validation |
| <img src="https://img.shields.io/badge/Recharts-22B5BF?logo=chart.js&logoColor=white" height="22"/> **Recharts** | 2.15.1 | Composable charting library for data visualization |
| <img src="https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black" height="22"/> **Firebase** | 11.9.1 | Backend services and authentication infrastructure |

### Deployment & DevOps

| Technology | Purpose |
|---|---|
| <img src="https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white" height="22"/> **Vercel** | Production deployment with automatic CI/CD from GitHub |
| <img src="https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white" height="22"/> **GitHub** | Source control and CI/CD trigger |

---

## 🏗️ Project Architecture

```
AquaInsights/
├── src/
│   ├── ai/
│   │   ├── genkit.ts                          # Genkit instance + Gemini model config
│   │   ├── dev.ts                             # Genkit dev server entry point
│   │   └── flows/
│   │       ├── cross-domain-correlation.ts    # AI flow: dataset correlation analysis
│   │       ├── generate-ocean-articles.ts     # AI flow: topic → full article
│   │       └── taxonomic-assistant-species-identification.ts  # AI flow: species ID
│   ├── app/
│   │   ├── page.tsx                           # Landing page (hero + CTA)
│   │   └── dashboard/
│   │       ├── layout.tsx                     # Dashboard shell with sidebar nav
│   │       ├── page.tsx                       # Dashboard home / redirect
│   │       ├── correlation/page.tsx           # Cross-domain correlation UI
│   │       ├── otolith/page.tsx               # Otolith visualizer UI
│   │       ├── edna/page.tsx                  # eDNA analysis (EDNA)
│   │       ├── taxonomy/page.tsx              # Taxonomic assistant UI
│   │       └── articles/page.tsx             # Ocean articles generator UI
│   ├── components/
│   │   ├── features/                          # Feature-specific components
│   │   │   ├── correlation-form.tsx
│   │   │   ├── taxonomic-assistant.tsx
│   │   │   ├── ocean-articles.tsx
│   │   │   └── otolith-visualizer.tsx
│   │   └── ui/                                # ShadCN UI primitives
│   └── lib/
│       ├── actions.ts                         # Next.js Server Actions (AI flow wrappers)
│       └── utils.ts                           # Shared utility functions
├── public/
│   └── screenshots/                           # App screenshots for README
├── next.config.ts                             # Next.js config (serverExternalPackages, images)
├── tailwind.config.ts                         # Tailwind theme customization
└── package.json
```

### Key Architectural Decisions

| Decision | Rationale |
|---|---|
| **Next.js App Router** | Enables Server Components and Server Actions — Genkit AI calls run entirely server-side, never exposing API keys to the client |
| **Server Actions for AI** | All Genkit flows are invoked via `'use server'` actions in `src/lib/actions.ts`, keeping AI logic in the Node.js runtime and away from webpack bundling |
| **serverExternalPackages** | Genkit, OpenTelemetry, and Handlebars are declared as server-external to prevent webpack from attempting to bundle Node.js-only modules |
| **ShadCN + Radix UI** | Provides fully accessible, unstyled primitives that compose cleanly with Tailwind CSS — no CSS overrides needed |
| **Zod for API validation** | All AI flow inputs are validated with Zod schemas before being passed to Genkit, preventing malformed prompts and providing clear error messages |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or later ([download](https://nodejs.org/))
- **npm** (comes with Node.js) or another package manager
- A **Google AI API Key** for Gemini ([get one free at Google AI Studio](https://aistudio.google.com/app/apikey))

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/GayatriParimiDev/AquaInsights.git
cd AquaInsights
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure environment variables**

Create a `.env.local` file in the project root:
```env
# Required — Google AI API key for Gemini (used by Genkit)
GOOGLE_GENAI_API_KEY=your_google_ai_api_key_here
```
> 🔑 Get your free API key at [Google AI Studio](https://aistudio.google.com/app/apikey). Gemini 2.5 Flash has a generous free tier (1,500 requests/day).

**4. Start the development server**
```bash
npm run dev
```
Open [http://localhost:9002](http://localhost:9002) in your browser.

**5. (Optional) Run the Genkit developer UI**
```bash
npm run genkit:dev
```
This launches the Genkit Flow Runner UI at `http://localhost:4000` — useful for testing AI flows in isolation.

---

## 🌐 Deployment on Vercel

This project is optimized for Vercel deployment.

**1. Push to GitHub** (already done if you cloned this repo)

**2. Connect to Vercel**
- Go to [vercel.com](https://vercel.com) → **New Project** → Import your GitHub repo
- Vercel auto-detects Next.js and configures the build

**3. Add Environment Variables in Vercel**
In your Vercel project → **Settings → Environment Variables**, add:
```
GOOGLE_GENAI_API_KEY = your_google_ai_api_key_here
```
> ⚠️ **This is critical.** Without this key, all AI features will fail at runtime even if the build succeeds.

**4. Deploy**
Vercel deploys automatically on every push to `main`.

### Cost Considerations on Vercel

| Service | Free Tier | Beyond Free Tier |
|---|---|---|
| **Vercel Hosting** | Hobby plan: 100GB bandwidth, unlimited static pages | Pro plan: $20/month |
| **Vercel Functions** | 100GB-hours execution/month | Pay per GB-hr |
| **Google Gemini API** | 1,500 requests/day, 1M tokens/min (Flash) | Pay per million tokens |

For personal or research use, **you will not be charged** as long as usage stays within these free tier limits. The Gemini API free tier is very generous for non-production/demo workloads.

---

## 📋 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack on port 9002 |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the codebase |
| `npm run typecheck` | Run TypeScript type checking without emitting files |
| `npm run genkit:dev` | Start Genkit developer UI for testing AI flows |
| `npm run genkit:watch` | Start Genkit developer UI in watch mode (hot-reload on flow changes) |

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

Please make sure your code passes `npm run typecheck` and `npm run lint` before submitting.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with 💙 for the ocean, by **Gayatri Parimisetti**

[![GitHub](https://img.shields.io/badge/GitHub-GayatriParimiDev-181717?style=flat-square&logo=github)](https://github.com/GayatriParimiDev)

</div>
