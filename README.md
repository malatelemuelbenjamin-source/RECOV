# RECOVPH — Phase 1 Public Website and UI/UX

**Recovery All-in-One Lost & Found App**  
_Lost Today. Found Tomorrow. Recovered Together._

RECOVPH is planned as a unified lost-and-found recovery platform for citizens, barangays, municipal and provincial LGUs, schools, transport operators, businesses, and platform administrators.

> **Current status: Phase 1 — public website and UI/UX preview.**  
> Phase 0 architecture and documentation are preserved. This phase adds the complete public website, reusable component system, item category system, organization information, draft policy pages, and clearly labeled UI previews. **Authentication, accounts, reporting, live item data, matching, claims, recovery workflows, notifications, organization portals, and admin portals are not active.** No live Supabase project is connected, and no report or contact message is stored or sent.

## What Phase 1 includes

- Public pages: Home, How It Works, Browse Items, Item Categories, About RECOVPH, Organizations, Contact, Privacy Policy (draft), Terms of Service (draft), Get Started preparation, and Login preparation.
- Header navigation, active link indicators, a keyboard-accessible mobile drawer, and a footer with legal and public links.
- 12 standard item categories and 8 proposed organization types, each with a reusable card and a consistent Lucide icon.
- Browse Items interface preview with Lost/Found tabs, search, category, municipality, and date filters, loading state, empty states, no-result state, reset, and a detail dialog. The preview is off by default and uses 12 clearly labeled local sample cards only.
- Contact form with local validation, focus on the first invalid field, and an explicit notice that nothing was sent or saved.
- Draft Privacy Policy and Terms of Service pages that state their draft status and do not claim independent legal certification.
- Preparation pages for Get Started and Login that explain planned features without pretending to work.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript 5.9 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 with project design tokens |
| Routing | React Router 7 (public routes and two redirects implemented; portals remain planned) |
| Backend integration | Supabase JS client wrapper, not connected and not called by public pages |
| Icons and type | Lucide icons, Plus Jakarta Sans variable font |
| Quality checks | TypeScript strict build, ESLint, production build, and browser checks |

## Quick start

Requirements: Node.js 22.12 or newer and npm. The project was checked with Node 24.22.1 and npm 11.19.1.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs at `http://localhost:3003`. Supabase values are optional until Phase 2. Leave them empty to run the public website without a backend.

For the Freebuff preview hostname, start the dev server with `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` set to the exact hostname shown in the preview panel. Do not commit that hostname or disable host checks. See [Environment setup](docs/development/ENVIRONMENT_SETUP.md#41-freebuff-preview-hostname).

```bash
npm run typecheck   # TypeScript project build
npm run lint        # ESLint
npm run build       # TypeScript + production Vite build
npm run preview     # Preview the production build on port 3003
```

## Public routes

| Route | Page | State |
| --- | --- | --- |
| `/` | Home | Public page |
| `/how-it-works` | How It Works | Public page with FAQ |
| `/browse-items` | Browse Items | Interface preview; sample cards only, off by default |
| `/categories` | Item Categories | Public page; 12 categories |
| `/about` | About RECOVPH | Public page |
| `/organizations` | Organizations | Public page; portal layout is a static preview |
| `/contact` | Contact | Local validation only; no delivery |
| `/privacy` | Privacy Policy | Draft |
| `/terms` | Terms of Service | Draft |
| `/get-started` | Get Started | Preparation page |
| `/login` | Login | Preparation page; no authentication |
| `/lost-items` | Redirect | → `/browse-items?type=lost` |
| `/found-items` | Redirect | → `/browse-items?type=found` |
| `*` | Not Found | Fallback page |

## Documentation

- [System architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
- [Project structure](docs/architecture/PROJECT_STRUCTURE.md)
- [Database blueprint](docs/database/DATABASE_BLUEPRINT.md)
- [Security plan](docs/security/SECURITY_PLAN.md)
- [Phase roadmap](docs/development/PHASE_ROADMAP.md)
- [Environment setup](docs/development/ENVIRONMENT_SETUP.md)

## Phase boundary

Phase 1 stops at a complete public website and UI/UX foundation. Every button and navigation element works or clearly explains that its feature is coming later. No fake reports, fake accounts, fake submissions, or invented partnerships exist.

Do not start Phase 2 until Phase 1 is approved.
