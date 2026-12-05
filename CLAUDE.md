@AGENTS.md

# Project structure

## Global (shared across features)
- `components/ui/` — reusable UI (Button, Input, Modal)
- `components/layout/` — Header, Sidebar, Footer
- `hooks/` — shared hooks
- `lib/` — API client, utils, helpers
- `services/` — shared API functions
- `types/` — shared TypeScript types
- `constants/` — app-wide constants, route paths
- `providers/` — context/query providers

## Feature folder structure
Every feature/route lives in `app/<feature>/`:
- `page.tsx` — route entry, composes components only (no logic)
- `layout.tsx` / `loading.tsx` / `error.tsx` — optional Next.js files
- `_components/` — UI components used only by this feature
- `_hooks/` — local state/logic hooks
- `_queries/` — data-fetching hooks (API calls)
- `_services/` — raw API request functions
- `_types/` — TypeScript types/interfaces
- `_schema/` — form validation schemas (optional)

## Rules
- Code used by 2+ features moves to the global folders.
- Import with the `@/` alias (e.g. `@/components/ui/Button`).
- Hooks are named `useXxx.ts`; components use PascalCase `.tsx`.

## Commands
- `pnpm dev` — run locally
- `pnpm lint` — must pass before commit
- Use pnpm only (not npm/yarn)
