# RECOVPH — Phase 0 Foundation

**Recovery All-in-One Lost & Found App**  
_Lost Today. Found Tomorrow. Recovered Together._

RECOVPH is planned as a unified lost-and-found recovery platform for citizens, barangays, municipal and provincial LGUs, schools, transport operators, businesses, and platform administrators.

> **Current status: Phase 0 only.**  
> This repository contains the application foundation, design system, architecture plans, database blueprint, security plan, and a prepared Supabase client layer. Accounts, reports, matching, claims, recovery workflows, notifications, and portals are **not active**. No live Supabase project is connected yet.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript 5.9 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 with project design tokens |
| Routing | React Router 7 (only `/` is implemented) |
| Backend integration | Supabase JS client wrapper, not connected |
| Icons and type | Lucide icons, Plus Jakarta Sans variable font |
| Quality checks | TypeScript strict build and ESLint |

## Quick start

Requirements: Node.js 22.12 or newer and npm. The foundation was checked with Node 24.22.1 and npm 11.19.1.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs at `http://localhost:3003`. Supabase values are optional in Phase 0. Leave them empty to run the public home page without a backend.

For the Freebuff preview hostname, start the dev server with `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` set to the exact hostname shown in the preview panel. Do not commit that hostname or disable host checks. See [Environment setup](docs/development/ENVIRONMENT_SETUP.md#41-freebuff-preview-hostname).

```bash
npm run typecheck   # TypeScript project build
npm run lint        # ESLint
npm run build       # TypeScript + production Vite build
npm run preview     # Preview the production build on port 3003
```

## Documentation

- [System architecture](docs/architecture/SYSTEM_ARCHITECTURE.md)
- [Project structure](docs/architecture/PROJECT_STRUCTURE.md)
- [Database blueprint](docs/database/DATABASE_BLUEPRINT.md)
- [Security plan](docs/security/SECURITY_PLAN.md)
- [Phase roadmap](docs/development/PHASE_ROADMAP.md)
- [Environment setup](docs/development/ENVIRONMENT_SETUP.md)

## Phase boundary

Phase 0 stops at a reviewable foundation. Only the public home page and a not-found page are routed. The route plan in `src/routes/route-plan.ts` lists future paths as planned items; it does not render placeholder portals or fake records.

Do not start Phase 1 until Phase 0 is approved.
