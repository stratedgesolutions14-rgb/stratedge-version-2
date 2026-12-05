@AGENTS.md

# Reference: old site (`stratedgesolutions/`)
`stratedgesolutions/` is a clone of the current live site (repo `stratedgesolutions14-rgb/stratedgesolutions`). It is **reference only**.
- This project recreates every page of the old site with a new design.
- Take all page content (text, images, data) from the old site. Do not invent content.
- Read and copy from it freely, but **never edit, run, install, commit, or push anything inside `stratedgesolutions/`**.
- Rebuild copied code to fit this project's structure and rules below. Do not paste it in as-is.
- The folder is git-ignored and excluded from lint and TypeScript here.

# Static website only
- Public pages only: no API routes, database, auth, admin, server actions or runtime fetching.
- One agreed exception: `app/api/contact/route.ts` (POST), which emails contact form messages through Resend, as on the live site. It needs `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `CONTACT_TO_EMAIL`. Add no other server routes.
- All content comes from static files: the `data/live/*.json` snapshots of the live site.
- Every `[slug]` route exports `generateStaticParams()` from the static data and `dynamicParams = false`.
- `cacheComponents` stays off in `next.config.ts` (Next 16 does not allow it together with `dynamicParams`).
- Never use `export const dynamic`, `revalidate`, `cookies()`, `headers()` or no-store fetches.
- `pnpm build` must list every page as static (○ or ●); the only allowed ƒ route is `/api/contact`.

# Project structure

## Global (shared across features)
- `components/ui/` — small reusable UI pieces (Button, Sheet, SectionTitle, ...)
- `components/sections/` — whole page sections used by 2+ features
- `components/layout/` — Navbar, Footer, site chrome
- `hooks/` — shared hooks
- `lib/` — utils, helpers
- `services/` — shared functions that read the static data (`<name>.service.ts`)
- `types/` — shared TypeScript types (domain types from `lib/`, `services/` and `data/` live here)
- `constants/` — app-wide constants, route paths
- `data/` — JSON content snapshots only (no `.ts` files)

## Feature folder structure
Every feature/route lives in `app/<feature>/`:
- `page.tsx` — route entry, composes components only: no inline components, helper functions, data shaping, JSON-LD building or long hard-coded content. `generateStaticParams` / `generateMetadata` just call a `_services` function.
- `layout.tsx` / `loading.tsx` / `error.tsx` — optional Next.js files
- `_components/` — React components only (`.tsx`, PascalCase); no `.ts` helpers, data, types or `.jsx`
- `_hooks/` — local state/logic hooks
- `_services/` — functions and feature-only static content that read/shape the static data (`<name>.service.ts`)
- `_types/` — all domain types for this feature, `<name>.types.ts` (component prop types may stay in the component)
- `_schema/` — form validation schemas, `<name>.schema.ts` (optional)
- `_styles/` — CSS used only by this feature
- `_constants/` and `_data/` are not allowed.
- The home page is `app/page.tsx`; its components live in the route group `app/(home)/` (no `/home` URL).

## Rules
- Code used by 2+ features moves to the global folders.
- Import with the `@/` alias (e.g. `@/components/ui/Button`). No relative `../` imports.
- Delete any file that nothing imports.
- Hooks are named `useXxx.ts`; components use PascalCase `.tsx`.
- Data readers are named `getXxx` (nothing is fetched at runtime).
- No `loading.tsx`: pages are prerendered, so there is nothing to wait for.

## Commands
- `pnpm dev` — run locally
- `pnpm lint` — must pass before commit
- Use pnpm only (not npm/yarn)
