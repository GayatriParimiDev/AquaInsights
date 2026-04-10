<div align="center">

<br/>

<img src="https://img.shields.io/badge/🌊-Aqua%20Insights-00BFA5?style=for-the-badge&labelColor=0D1B2A&color=00BFA5" height="50"/>

# Aqua Insights

### *An AI-Driven Unified Data Platform for Oceanographic, Fisheries, and Molecular Biodiversity Insights*

[![Next.js](https://img.shields.io/badge/Next.js_15-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

<br/>

> **Aqua Insights** bridges the gap between complex marine data and actionable intelligence. Built for researchers, conservationists, and policy-makers who need to make sense of oceanographic, fisheries, and biodiversity data — all in one place.

<br/>

</div>

---

## 🌊 Overview

The ocean covers over **70% of the Earth's surface** and is home to more than **250,000 known species**, yet our ability to integrate and analyze its diverse datasets remains fragmented and siloed. **Aqua Insights** changes that.

This platform is a next-generation marine science intelligence tool that combines **interactive data visualization**, **AI-powered analysis**, and **cross-domain correlation** to give marine scientists and conservationists an unprecedented view of ocean health, biodiversity trends, and fisheries dynamics — all accessible through a clean, modern web interface.

Whether you're studying the impact of rising sea temperatures on fish populations, identifying an unknown marine species, or correlating biodiversity datasets, Aqua Insights provides the tools to do it efficiently and intelligently.

---

## 📸 Screenshots

### 🏠 Landing Page
![Aqua Insights Landing Page](docs/screenshots/landing.png)

A cinematic, full-bleed landing page featuring a dramatic ocean photograph. The title **Aqua Insights** is centered with its tagline — *"An AI-Driven Unified Data Platform for Oceanographic, Fisheries, and Molecular Biodiversity Insights"* — and a prominent **"Enter Dashboard"** call-to-action button. The dark overlay and atmospheric design immediately convey the depth and seriousness of the platform.

---

### 🔗 Cross-Domain Correlation Analysis
![Cross-Domain Correlation Analysis](docs/screenshots/correlation.png)

The **Correlation Analysis** module is one of the most powerful features of Aqua Insights. Users can:
- Select from **Oceanographic Datasets** (Temperature Data, Salinity Data, Nutrient Data)
- Select from **Biodiversity Datasets** (Fish Abundance Data, Species Richness Data, Plankton Biomass Data)
- Define a custom **Research Focus** query (e.g. *"Impact of rising sea temperatures on coastal fish populations"*)
- Trigger an **AI-powered analysis** via the **Run AI Analysis** button

The left sidebar provides seamless navigation between all dashboard modules, with blue `AI` badges marking AI-powered sections.

---

### 🐟 Otolith Visualizer
![Otolith Visualizer](docs/screenshots/otolith.png)

Otoliths — tiny calcium carbonate structures inside fish ears — are critical for fish age estimation and ecosystem studies. The **Otolith Visualizer** offers:
- An **interactive canvas model** that renders otolith shape with concentric growth rings
- A live **Reference Image** of the corresponding fish species
- Adjustable sliders for **Length (mm)**, **Width (mm)**, and **Growth Rings** that dynamically update the visualization in real time
- A side-by-side layout comparing the abstract model with the reference photograph

This tool is invaluable for fisheries researchers doing morphometric analysis without expensive lab equipment.

---

### 🗺️ Interactive Ocean Viewer
![Interactive Ocean Viewer](docs/screenshots/ocean-viewer.png)

An immersive **full-screen ocean imagery viewer** that brings the underwater world to life:
- High-resolution underwater imagery showing coral reefs, fish schools, and biodiversity hotspots
- **Interactive data point markers** (glowing teal dots) overlaid on the ocean scene, allowing users to click and explore location-specific data
- The viewer serves as a visual anchor for oceanographic datasets, giving geographical and ecological context to the numbers

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🗺️ **Interactive Ocean Viewer** | Visualize oceanographic data points on high-res underwater imagery with interactive hotspot markers |
| 🔗 **AI Correlation Analysis** | Cross-domain analysis of ocean parameters vs. biodiversity datasets, powered by Gemini AI |
| 🐟 **Otolith Visualizer** | Real-time interactive morphometrics tool for fish otolith shape and growth ring analysis |
| 🔬 **AI Taxonomic Assistant** | Identify marine species by describing their characteristics — AI returns taxonomy & habitats |
| 📰 **AI Ocean Articles** | On-demand AI-generated, in-depth scientific articles on marine biology and oceanography |
| 🧭 **Unified Dashboard** | Single-pane navigation across all tools with a clean dark-themed sidebar |

---

## 🛠️ Technology Stack

### Core Framework & Language

| Technology | Description |
|---|---|
| [![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/) | React framework with App Router, Server Components & Server Actions |
| [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/) | Statically typed JavaScript for robust, maintainable code |
| [![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/) | UI rendering library powering all interactive components |

### Styling & UI

| Technology | Description |
|---|---|
| [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/) | Utility-first CSS for rapid, consistent, responsive styling |
| [![ShadCN UI](https://img.shields.io/badge/ShadCN_UI-000000?style=flat-square&logo=shadcnui&logoColor=white)](https://ui.shadcn.com/) | Accessible, composable component library built on Radix UI |
| [![Lucide](https://img.shields.io/badge/Lucide_React-F56565?style=flat-square&logo=lucide&logoColor=white)](https://lucide.dev/) | Clean, consistent SVG icon library |

### AI & Machine Learning

| Technology | Description |
|---|---|
| [![Google Genkit](https://img.shields.io/badge/Google_Genkit-4285F4?style=flat-square&logo=google&logoColor=white)](https://firebase.google.com/docs/genkit) | AI orchestration framework for defining flows, prompts, and tools |
| [![Gemini 2.5 Flash](https://img.shields.io/badge/Gemini_2.5_Flash-8E24AA?style=flat-square&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/) | Google's fast, multimodal LLM powering all AI features |

### Forms & Validation

| Technology | Description |
|---|---|
| [![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=flat-square&logo=reacthookform&logoColor=white)](https://react-hook-form.com/) | Performant, flexible form state management |
| [![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white)](https://zod.dev/) | TypeScript-first schema declaration and runtime validation |

### Deployment & Infrastructure

| Technology | Description |
|---|---|
| [![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/) | Zero-config deployment platform with edge network & CI/CD |
| [![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/) | Source control, version management, and automated deployments |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or later ([download here](https://nodejs.org/))
- **npm** (comes with Node.js) or any compatible package manager
- A **Google AI API Key** for Gemini (get one at [Google AI Studio](https://aistudio.google.com/apikey))

### Installation

**1. Clone the repository:**
```bash
git clone https://github.com/GayatriParimiDev/AquaInsights.git
cd AquaInsights
```

**2. Install dependencies:**
```bash
npm install
```

**3. Configure environment variables:**

Create a `.env.local` file in the project root:
```env
GOOGLE_GENAI_API_KEY=your_google_ai_api_key_here
```

> ⚠️ **Important:** Never commit your `.env.local` file. It is already included in `.gitignore`.

**4. Start the development server:**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app will hot-reload as you make changes.

---

## 📁 Project Structure

```
AquaInsights/
├── src/
│   ├── ai/
│   │   ├── flows/                    # Genkit AI flow definitions
│   │   │   ├── cross-domain-correlation.ts
│   │   │   ├── generate-ocean-articles.ts
│   │   │   └── taxonomic-assistant-species-identification.ts
│   │   └── genkit.ts                 # Genkit + Google AI plugin configuration
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── correlation/          # Correlation Analysis page
│   │   │   ├── edna/                 # eDNA analysis page
│   │   │   ├── otolith/             # Otolith Visualizer page
│   │   │   ├── taxonomy/            # Taxonomic Assistant page
│   │   │   └── articles/            # AI Ocean Articles page
│   │   └── page.tsx                 # Landing page
│   ├── components/
│   │   ├── features/                # Feature-specific components
│   │   └── ui/                      # ShadCN UI base components
│   └── lib/
│       └── actions.ts               # Next.js Server Actions (AI calls)
├── public/                          # Static assets
├── docs/screenshots/                # README screenshots
├── next.config.ts                   # Next.js configuration
└── tailwind.config.ts               # Tailwind CSS theme configuration
```

---

## 🤖 AI Features Deep Dive

### Cross-Domain Correlation Analysis
Uses a **Genkit flow** with a custom `datasetSelector` tool. The AI is prompted as a marine data analyst, selects the most relevant datasets based on your research query, and performs a statistical correlation analysis returning both raw results and key scientific insights.

### Taxonomic Assistant (Species Identification)
A conversational AI flow where users describe morphological characteristics of an unknown marine organism. Gemini 2.5 Flash returns a structured taxonomic classification including **Kingdom → Species** hierarchy, common names, and typical habitats.

### AI Ocean Articles Generator
Given a topic (e.g., *"Deep-sea hydrothermal vents"*), Genkit orchestrates a Gemini prompt that produces a well-structured, scientifically accurate article complete with an introduction, body sections, and conclusion — ready to be cited and shared.

---

## 🌍 Deployment on Vercel

The application is continuously deployed via **Vercel** on every push to `main`.

### Environment Variables Required on Vercel
Go to your **Vercel Project → Settings → Environment Variables** and add:

| Variable | Description |
|---|---|
| `GOOGLE_GENAI_API_KEY` | Your Google AI Studio API key for Gemini access |

### Build Configuration
No special build configuration needed — Vercel auto-detects Next.js and applies optimal settings. The `next.config.ts` includes:
- `serverExternalPackages` for Genkit, OpenTelemetry & Handlebars (keeps AI libraries server-side only)
- Image optimization for all external image domains used in the platform

---

## 📄 License

This project is licensed under the **MIT License** — see the [`LICENSE`](LICENSE) file for details.

---

<div align="center">

Made with 🌊 by [Gayatri Parimi](https://github.com/GayatriParimiDev)

*Protecting our oceans starts with understanding them.*

</div>
