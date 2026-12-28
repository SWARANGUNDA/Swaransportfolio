# Swaran Gunda — Personal Portfolio

Personal portfolio showcasing my work in multimodal machine learning, explainable AI, full-stack software engineering, hardware prototyping and computational research.

> **Live Portfolio URL:** *Add your deployed URL here right after deploying on Vercel / Netlify / Cloudflare Pages.*

## What's Inside

- **Hero & Navigation:** Dark-mode hero (with full light-theme toggle), SG identity, configurable availability (`campus` / `remote`), and a lazy-loaded Three.js WebGL particle wave with reduced-motion and non-WebGL fallbacks.
- **Selected Work (`5 Engineering Projects` · `4 Completed` · `1 In Development`):**
  - **`!healthprism`** (`Completed`; research prototype; research identity: `TeleMed-M3`; live demo + GitHub)
  - **`NutriSphere`** (`In Development`; inspired by SVH Nutrition Centre; React, TypeScript, Supabase, PostgreSQL)
  - **`SAMVAAD`** (`Completed`; full-stack social platform built with AI-assisted iterative development; React, Node.js, Express, Socket.IO, PostgreSQL, Redis, Docker)
  - **`LUMOVITA`** (`Completed`; working solar-powered LED wound-care prototype — **3rd Prize, Prakalp Project Expo** — extended into computational multiphysics research; interactive 4-step journey + toggleable Physical Hardware / Computational Framework views)
  - **`RADC`** (`Completed`; 5-member academic cybersecurity team project inspired by **SRDC**, Zhou et al., AAAI 2025; AI-assisted research implementation)
- **Research & Manuscripts (`2 Submitted Manuscripts`):**
  - **`TeleMed-M3`** — *SN Computer Science* (`Submitted · Editor Assigned`, November 2026)
  - **`LUMOVITA`** — *Health and Technology* (`Submitted · With Editor`, December 2026)
  - Interactive 5-tab detail modals, full-screen visual previews, and cross-links to related projects.
- **Skills & Technologies:** Six structured personal-skill cards separated cleanly from project-specific stacks (`src/data/skills.ts`), distinguishing **Core Skills**, **Working Knowledge**, **Academic Fundamentals**, and **AI-Assisted Development** with zero arbitrary scores or percentages.
- **Experience & Milestones:** Unified timeline where each engineering project appears once with nested awards and manuscript submissions, multi-category filters, and direct **View Project**, **Explore Research**, and **GitHub** actions.
- **About (`Beyond the code.`):** Responsive 12-column bento grid covering story, academic journey (`KMIT`, `8.7 / 10 CGPA`, `Intermediate MPC 97.1%`), motivation, AI-assisted workflow, learning interests, and internship CTA.
- **Resume PDF & Contact:** Inline PDF preview, direct PDF download (`public/resume/Swaran_Gunda_Resume.pdf`, tracked for Git-connected deploys), print, accessible HTML view, and email-first contact section with optional `VITE_CONTACT_ENDPOINT` form support.
- **Command Palette:** `Ctrl+K` / `Cmd+K` search across sections, projects (with statuses), manuscripts, personal skills, and quick actions.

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

## Deploy (Vercel / Netlify)

Preconfigured with `vercel.json` and `netlify.toml` (SPA rewrites and HTTP security headers). `public/resume/Swaran_Gunda_Resume.pdf` is tracked in Git so Git-connected deploys serve the downloadable PDF automatically with no manual file upload required.

1. Import `https://github.com/SWARANGUNDA/Swaransportfolio` in **Vercel** or **Netlify**.
2. Build command: `npm run build` · Output directory: `dist`.
3. Optional environment variables (see `.env.example`; never place secrets in `VITE_*` variables):

```env
VITE_SITE_URL=
VITE_CONTACT_ENDPOINT=
VITE_CONTACT_ENABLED=false
VITE_RESUME_ENABLED=true
VITE_LIGHT_THEME_ENABLED=true
VITE_AVAILABILITY_MODE=campus
```

## Content Configuration

- Portfolio & project data: `src/data/portfolioData.ts`
- Submitted manuscripts: `src/data/manuscripts.ts`
- Personal skills (separate from project stacks): `src/data/skills.ts`
- Automated validation: `scripts/validate-content.mjs`
- Public resume PDF: `public/resume/Swaran_Gunda_Resume.pdf`

## Contact

- **Email:** swarangunda023@gmail.com
- **GitHub:** [github.com/SWARANGUNDA](https://github.com/SWARANGUNDA)
- **LinkedIn:** [linkedin.com/in/swarangunda023](https://www.linkedin.com/in/swarangunda023/)
