# Syed Zohaib Karim — Data Science & Analytics Portfolio

Frontend for Syed Zohaib Karim's portfolio website, built to match the Stitch **Telemetry & Craft** design system.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + CSS custom properties (dark/light themes)
- **UI Primitives:** shadcn/ui (`Dialog`, `Command`, `Badge`)
- **Motion & Data Viz:** Framer Motion, Recharts, Lucide React

## Getting Started

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

See `.env.example`:

- `VITE_API_URL` — Base URL for the backend contact endpoint (`POST ${VITE_API_URL}/api/contact`).

## Data & Placeholders

All portfolio content lives in `src/data/`:

- `profile.ts` — Bio, KPI counters, publication metadata, and centralized `PLACEHOLDER_LINKS` (marked with `TODO:` comments).
- `skills.ts` — Skill categories, radar proficiency scores, and project mappings.
- `projects.ts` — Featured case study, project cards, and modal metrics.
- `experience.ts` — Internships and job simulations.
- `certifications.ts` — 25 categorized credentials with featured flags.
- `education.ts` — Academic history.

## Scripts

- `npm run dev` — Start local Vite dev server
- `npm run build` — Type-check and create production bundle
- `npm run lint` — Run oxlint
- `npm run preview` — Preview production build locally
