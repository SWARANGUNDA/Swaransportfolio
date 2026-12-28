# Swaran Gunda — Personal Portfolio

Personal portfolio showcasing my work in multimodal machine learning, explainable AI, full-stack software engineering and computational research.

> Live Portfolio URL: *Add your deployed URL here once published (Vercel / Netlify / Cloudflare Pages).*

## Key Features

- **Hero & Navigation:** Compact dark-mode hero (with optional light theme), SG identity, availability configurable for campus (`campus`) or remote (`remote`) internships, and a lazy-loaded Three.js WebGL particle wave with non-WebGL and reduced-motion fallbacks.
- **Selected Work & Case Studies:** Ordered showcase cards for **`!healthprism`** (`Completed`; research prototype with associated research identity `TeleMed-M3`; live demo + GitHub), **`NutriSphere`** (`In Development`; inspired by the family-run SVH Nutrition Centre; `TypeScript`, `React`, `Supabase`), **`SAMVAAD`** (`Completed`; `React`, `Node.js`, `Socket.IO`, `PostgreSQL`, `Redis`, `Docker`), **`LUMOVITA`** (`Completed`; solar-powered LED wound-care exhibition prototype extended into computational multiphysics research), and **`RADC`** (`Completed`; 5-member academic research implementation inspired by SRDC, Zhou et al., AAAI 2025). Includes full-screen visual previews, deep linking with backward-compatible aliases, and interactive case studies.
- **Research & Manuscripts:** Highlights two submitted manuscripts — `TeleMed-M3` (*SN Computer Science*, `Submitted · Editor Assigned`, November 2026) and `LUMOVITA` (*Health and Technology*, `Submitted · With Editor`, December 2026) — with interactive 5-tab detail modals, cross-links to related engineering projects, and compact research interests separated cleanly from submitted work.
- **Skills & Technologies:** Six structured personal-skill groups separated cleanly from project-specific technology stacks (`src/data/skills.ts`), distinguishing **Core Skills**, **Working Knowledge**, **Academic Fundamentals**, and **AI-Assisted Development** with zero arbitrary percentages or proficiency scores.
- **Experience & Milestones + About Me:** Chronological timeline with progressive disclosure and concise personal background.
- **Resume PDF & Contact Fallback:** Inline PDF preview, direct PDF download, open-in-tab, print, and accessible HTML view. Contact form supports `VITE_CONTACT_ENDPOINT` with validation, honeypot spam protection, and direct-email fallback when unconfigured.
- **Command Palette:** `Ctrl+K` / `Cmd+K` search across sections, projects, research manuscripts, skills, and quick actions with arrow/Enter/Escape navigation and focus restoration.

## Tech Stack

- React 18, TypeScript, Vite 6, Tailwind CSS 3
- Framer Motion, GSAP (ScrollTrigger), Three.js, Lucide React

## Quick Start

```bash
npm install               # Install dependencies
npm run dev               # Start local dev server (http://127.0.0.1:5173/)
npm run validate:content  # Run automated content & evidence validation
npm run build             # Validate content, type-check (tsc), and build dist/
npm run preview           # Preview production build locally
```

## Environment Variables

Copy `.env.example` to `.env.local` (never put private secrets in `VITE_` variables):

```env
VITE_SITE_URL=
VITE_CONTACT_ENDPOINT=
VITE_CONTACT_ENABLED=false
VITE_RESUME_ENABLED=true
VITE_LIGHT_THEME_ENABLED=true
VITE_AVAILABILITY_MODE=campus
```

## Deployment

Preconfigured for **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml`) with SPA rewrites and standard HTTP security headers. Build command: `npm run build`, output directory: `dist`.

## Content Configuration

All portfolio content lives in `src/data/portfolioData.ts`, `src/data/manuscripts.ts`, and `src/data/projectVisuals.ts`, validated by `scripts/validate-content.mjs`. Replace `public/resume/Swaran_Gunda_Resume.pdf` when updating the downloadable resume.

## Contact

- **Email:** swarangunda023@gmail.com
- **GitHub:** [github.com/SWARANGUNDA](https://github.com/SWARANGUNDA)
- **LinkedIn:** [linkedin.com/in/swarangunda023](https://www.linkedin.com/in/swarangunda023/)
