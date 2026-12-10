# CLAUDE.md

## Project Overview

Single-page portfolio and front-facing resume website for David Gao (`https://www.david-gao.com`), built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## Commands

```bash
yarn dev        # Development server
yarn build      # Production build (tsc + next build)
yarn lint       # Prettier format + ESLint fix
yarn clean      # Remove .next and build-tsc dirs
yarn sitemap    # Generate sitemap.xml and robots.txt via next-sitemap
python resume/build.py  # Regenerate PDF, DOCX, MD, and JSON resume outputs into public/
```

## Architecture

- **Single source of truth for resume data:** `resume/resume.json` drives both the downloadable resumes (via `resume/build.py`) and the website's Experience, Skills, Education, Certifications, and Contact details (imported by `src/data/site.ts`).
- **Website-only content:** `src/data/site.ts` holds hero copy, target roles, case studies (including the real GPT-4o feedback sample), impact stats, featured YouTube videos/public work, and testimonials.
- **Components:**
  - `src/components/Layout/Page.tsx` — Head metadata, Open Graph/Twitter card tags, canonical URL, and `schema.org` Person JSON-LD.
  - `src/components/site/` — Section components (`Nav`, `Hero`, `EngineDiagram`, `Work`, `CaseStudyArchitecture`, `Impact`, `Experience`, `Skills`, `About`, `Contact`, `Footer`, `CommandPalette`).
  - `src/components/Icon/` — SVG social icons (`GithubIcon`, `LinkedInIcon`, `Icon`).
  - `src/hooks/useSiteEffects.ts` — Scroll reveals, pointer glow/spotlight, reduced motion, and command palette trigger.
  - `src/pages/index.tsx` — Composes all sections on a single page.

## Code Conventions

- All components must be wrapped in `React.memo()` — ESLint enforces this.
- Functional components with TypeScript; strict checks (`noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`).
- Tailwind for utility classes, `src/globalStyles.scss` for global/print/effect styles.
- Import order enforced by `simple-import-sort`.
- Prettier: 2-space indent, 120 char width, single quotes, no bracket spacing.
