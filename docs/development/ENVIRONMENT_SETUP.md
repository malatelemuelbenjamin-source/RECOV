# RECOVPH Environment Setup

- **Status:** Verified for Phase 1 on 2026-12-16.
- **Scope:** Local development, Freebuff preview, environment variables, dependency versions, Phase 1 checks, and known limitations.

## 1. Environment inspected

| Item | Finding |
| --- | --- |
| Workspace | Existing RECOVPH project folder in a Freebuff cloud workspace, on branch `freebuff/fc489df692677ba95ad47f97` |
| Operating environment | Linux cloud VM; terminal and file editing supported |
| Node.js | `v24.22.1` |
| npm | `11.19.1` |
| Git | `2.43.0` |
| Package installation | Works; npm registry reachable; 185 packages installed from `package-lock.json` |
| Preview | Freebuff preview panel maps a public preview hostname to port `3003` on the workspace |
| Backend variables | No `SUPABASE_*` or `VITE_*` environment variables were set in the command environment |
| Connected backend | None. No Supabase project or credentials were available through the workspace service lookup |
| Existing files | Existing Phase 0 project files were preserved; Phase 1 replaced only the public shell and added new public components, constants, and pages |

No Freebuff-specific build commands were invented. The setup uses standard npm and Vite commands, with one Vite environment variable for the preview hostname.

## 2. Stack and installed versions

Direct dependencies from `package-lock.json` and `npm ls --depth=0`:

| Package | Version | Purpose |
| --- | --- | --- |
| `react` | 19.3.1 | UI runtime |
| `react-dom` | 19.3.1 | DOM renderer |
| `react-router-dom` | 7.18.7 | SPA routes; Phase 1 public routes, redirects, and the not-found fallback are active |
| `@supabase/supabase-js` | 2.120.1 | Prepared browser client |
| `lucide-react` | 1.92.0 | Icons |
| `@fontsource-variable/plus-jakarta-sans` | 5.3.1 | Locally bundled variable font |
| `vite` | 8.4.4 | Dev server and production build |
| `@vitejs/plugin-react` | 6.3.1 | React support for Vite |
| `typescript` | 5.9.3 | Strict type checking and project build |
| `tailwindcss` | 4.3.5 | Styling engine |
| `@tailwindcss/vite` | 4.3.5 | Tailwind integration for Vite |
| `eslint` | 10.17.0 | Linting |
| `@eslint/js` | 10.0.1 | Recommended JavaScript rules |
| `typescript-eslint` | 8.76.0 | TypeScript lint rules |
| `eslint-plugin-react-hooks` | 7.1.1 | React hooks rules |
| `eslint-plugin-react-refresh` | 0.5.8 | Fast-refresh export rules |
| `globals` | 17.15.0 | Browser globals for ESLint |
| `@types/node` | 24.19.5 | Node types for `vite.config.ts` |
| `@types/react` | 19.3.4 | React types |
| `@types/react-dom` | 19.3.0 | React DOM types |

TypeScript is held on the 5.9 line because `typescript-eslint` 8.76 declares `typescript >=4.8.4 <6.1.0`. npm currently offers a newer TypeScript major; do not upgrade it without confirming lint support. `package-lock.json` records the resolved dependency tree.

## 3. Prerequisites

- Node.js 22.12 or newer (Vite 8 requires `^20.19.0 || >=22.12.0`; tested on 24.22.1)
- npm 10 or newer (tested on 11.19.1)
- Git, optional for local development
- A current browser (Chrome, Edge, Firefox, or Safari)

No global CLI, database, Docker, or Supabase account is needed to run Phase 1.

## 4. First-time setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

- `npm install` uses the lockfile. Do not upgrade dependencies while installing for Phase 1.
- `.env.local` is optional in Phase 1. Leave the `VITE_` values empty if no Supabase project exists.
- The dev server listens on `0.0.0.0:3003` with `strictPort: true`.
- Local URL: `http://localhost:3003/`
- The Freebuff preview panel shows the app on port `3003`.

### 4.1 Freebuff preview hostname

Vite's host allowlist stays at its secure default. To let the Freebuff preview proxy reach the dev server, set the exact preview hostname for that process only:

```bash
__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS='<exact-hostname-from-the-preview-panel>' npm run dev
```

Rules:

- Use the exact hostname shown by the preview panel. Do not use `allowedHosts: true` and do not add wildcards.
- Do not commit the ephemeral preview hostname to `vite.config.ts`, `.env.example`, or docs.
- If the hostname is missing or wrong, the preview loads with a `403` blocked-host response. Restart the dev server with the correct value.
- For local-only work, plain `npm run dev` is sufficient.
- When using `npm run preview` for the built app, apply the same per-process variable.

Example background start used during validation:

```bash
__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS='<exact-hostname>' nohup npm run dev > /tmp/recovph-dev.log 2>&1 &
```

Check the response over localhost while sending the preview hostname as the `Host` header:

```bash
curl -s -o /dev/null -w '%{http_code}\n' \
  -H 'Host: <exact-hostname>' http://127.0.0.1:3003/
```

A `200` response confirms Vite accepts the preview host. The Browser panel shows the live page.

## 5. npm scripts

| Script | Command | Use |
| --- | --- | --- |
| `npm run dev` | `vite` | Start the development server on port 3003 |
| `npm run typecheck` | `tsc -b --pretty false` | Strict TypeScript check without emitting files |
| `npm run lint` | `eslint .` | Lint TypeScript and React code |
| `npm run build` | `tsc -b && vite build` | Type check and create `dist/` |
| `npm run preview` | `vite preview` | Serve the built app on port 3003 |

There is no test script in Phase 1 because no test runner is installed. Automated tests begin with the security checks in Phase 2.

## 6. Environment variables

Only variable names are in `.env.example`. No real values are in the repository.

| Variable | Required in Phase 1 | Exposed to browser | Source | Notes |
| --- | --- | --- | --- | --- |
| `VITE_SUPABASE_URL` | No | Yes | Supabase Dashboard → Project Settings → Data API | Must be a valid `http(s)` URL to count as configured |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | No | Yes | Supabase Dashboard → Project Settings → API Keys | Preferred public client key; safe for the browser only with RLS enabled |
| `VITE_SUPABASE_ANON_KEY` | No | Yes | Legacy Supabase API settings | Fallback alias accepted only when the publishable key is empty |

Client behavior in `src/integrations/supabase/client.ts`:

- Reads the URL and key from Vite environment values.
- Treats missing values or an invalid URL as "not configured."
- `getSupabaseClient()` returns `null` when not configured. It is lazy and never called by any Phase 1 public page.
- Uses `persistSession: true`, `autoRefreshToken: true`, `detectSessionInUrl: true`, and `flowType: 'pkce'` when a client is created.
- Never reads or references a service-role key.

Security rules:

- Any `VITE_` value is embedded in the browser bundle. Treat it as public.
- Never place a Supabase secret or service-role key in a `VITE_` variable, `.env.example`, source code, or chat.
- `.env`, `.env.local`, and other `.env.*` files are gitignored. Only `.env.example` is committed.
- Restart the dev server after editing `.env.local`; Vite loads environment files at startup.
- Vite does not expose non-`VITE_` variables to client code. Server-only values belong in Edge Function secrets when those exist.

Checking that only the example file exists:

```bash
find . -maxdepth 1 -name '.env*' -printf '%f\n'
# Expected: .env.example, plus at most a local, gitignored .env.local
```

## 7. Connecting Supabase (after Phase 1 approval)

Phase 1 does not create a project or run migrations. When Phase 2 starts:

1. Create a free Supabase project and choose the closest available region to the Philippines.
2. Copy the project URL into `.env.local` as `VITE_SUPABASE_URL`.
3. Copy the publishable (or legacy anon) client key into `.env.local` as `VITE_SUPABASE_PUBLISHABLE_KEY`. Keep the secret/service-role key out of the frontend.
4. Restart the dev server. The prepared client will now return a configured client when called.
5. Configure Supabase Auth: email provider, email confirmation, password policy, site URL, redirect allowlist (`http://localhost:3003` locally), and rate limits.
6. Review and apply migrations from `supabase/migrations/` only after they exist. Phase 1 contains only a README there.
7. Confirm Row Level Security and grants with the Phase 2 checklist in the [security plan](../security/SECURITY_PLAN.md) before using any real or personal data.

Do not enable paid add-ons. Confirm current free-tier limits and inactivity pause behavior in the Supabase dashboard before relying on them.

## 8. Phase 1 verification results

Checks were run on 2026-12-16 from the project root.

| Check | Result | Detail |
| --- | --- | --- |
| `npm run typecheck` | Pass | Exit code 0; no TypeScript errors |
| `npm run lint` | Pass | Exit code 0; no ESLint errors or warnings |
| `npm run build` | Pass | Exit code 0; Vite 8.4.4 built in about 680 ms; JS 448.33 kB (gzip 127.20 kB), CSS 57.03 kB (gzip 12.16 kB); fonts emitted locally |
| Dev server | Pass | Vite ready on port 3003; request with the preview `Host` header returned HTTP 200 |
| Route sweep (1280 px) | Pass | All 11 public routes, Get Started intent variants, Login, both redirects, and the not-found fallback loaded with the expected titles and headings; 0 console errors, 0 warnings, 0 broken images |
| Desktop navigation | Pass | All six header links navigate and show the active state; Login and Get Started point to their preparation pages; all footer links point to valid public routes; logo returns home |
| FAQ interaction | Pass | Native `<details>` items open by mouse click and keyboard Enter |
| Browse Items preview | Pass | Default honest empty state with 0 cards; "Show sample preview" shows a loading state then 6 cards per tab (12 local samples); tabs, search, category, municipality, date filters, reset, no-result state, deep links, and hide action verified |
| Item dialog and keyboard tabs | Pass | Dialog has no claim action, closes on Escape, and returns focus to the triggering card; Arrow keys, Home, and End move between tabs |
| Contact validation | Pass | Empty, invalid email, and short-message cases show inline errors and focus the first invalid field; a valid submit shows the "nothing was sent or saved" notice, keeps the entries, makes 0 network requests, and clears the notice on edit |
| Mobile navigation (390 px) | Pass | Modal drawer opens with focus on Close, traps focus, locks scroll, closes on Escape and returns focus to the menu button, and closes when a link navigates |
| Responsive overflow | Pass | All public routes checked at 320, 390, 768, 1024, and 1280 px widths; no horizontal page overflow |
| Environment files | Pass | Only `.env.example` is tracked; `.env.local` is gitignored and has no `VITE_` Supabase values. No credentials were added in Phase 1 |
| Repository and build secret scan | Pass | 103 project files plus `dist/` scanned; no key-like values, private keys, live Supabase URLs, or non-empty Supabase values found in tracked or generated files |
| Documentation link check | Pass | 21 Markdown files; 25 relative links checked; 0 broken |

`npm run preview` was not run separately; the production build output and the dev server were verified. No automated tests, formal accessibility audit, penetration test, or load test exist in Phase 1. Draft policy pages were checked for layout and links, not for legal sufficiency.

## 9. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Vite exits with "Port 3003 is already in use" | Another process is using the strict port | Stop only this project's dev server process, or change the port in `README.md`, `vite.config.ts`, and docs together |
| Vite reports "Found another Vite dev process for this project" | A previous dev server for this workspace is still running, or a cloud runner restart left a stale command lock | Check the PID with `ps -p <pid>`. If it is running, stop only that server by its PID. If it is defunct and port 3003 is free, remove only the stale JSON in `node_modules/.vite/lock/` and start again |
| Preview shows `403` or blocked host | Preview hostname is not allowed | Restart with `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` set to the exact preview hostname for that process |
| `getSupabaseClient()` returns `null` | Missing URL/key or invalid URL | Add values to `.env.local`, restart the dev server; this is expected in Phase 1 |
| Environment change not picked up | Vite loaded env at startup | Restart `npm run dev` |
| Build or lint errors after updating TypeScript | TypeScript 7 is outside current `typescript-eslint` peer range | Reinstall from the lockfile; stay on the TypeScript 5.9 line until lint support is confirmed |
| Node engine warning or Vite start failure | Node is older than 22.12 | Use Node 22.12+ or 24.x |
| Icons or fonts do not show in a restricted network | Initial `npm install` was not completed | Run `npm install`; fonts are bundled from the local package, not a CDN |

## 10. Adding a new environment variable

1. Add the variable name with an empty placeholder to `.env.example`.
2. Add its type to `src/vite-env.d.ts` if it is a `VITE_` variable.
3. Read it in one configuration or integration module; validate it and handle missing values explicitly.
4. Document it in this file with its exposure level, source, and whether it is required.
5. Add it to `.env.local` locally only. Never commit a real value.
6. If the value is a secret, do not prefix it with `VITE_`. Put it in a server-only secret store when server functions exist.

## 11. Freebuff limitations and notes

- **No linked backend:** The workspace had no Supabase project, credentials, or managed Supabase entry. The integration is prepared in code, but no authentication, database, or storage exists yet.
- **Preview port:** Freebuff exposes the app on port `3003`; both server and preview configs use that port.
- **Preview hostname:** The preview hostname must be supplied per process through `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`. Do not hardcode it.
- **Command time limits:** Long-running servers must run in the background with logs. During validation, the dev server ran in the background with logs in `/tmp/recovph-dev.log` and its PID in `/tmp/recovph-dev.pid`.
- **Package versions:** Latest available packages were installed at Phase 0, except TypeScript, which was intentionally kept on 5.9 for lint compatibility. Phase 1 added no new dependencies.
- **No deployment:** No production hosting, domain, or public URL was configured. Freebuff preview is a development preview, not a deployment.
- **No paid services:** No paid APIs, email/SMS services, mapping, or analytics were activated.

## 12. Next setup actions

1. User approves Phase 1.
2. Create a free Supabase project and supply local credentials through `.env.local`.
3. Configure Auth and begin reviewed migrations and RLS policies from Phase 2.
4. Approve category seeds and the draft retention schedule.
5. Select free static hosting only when deployment is in scope.
