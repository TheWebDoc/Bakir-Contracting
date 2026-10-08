# Bakir Contracting Website

Revamped marketing site for Bakir Contracting (Edmonton/Sherwood Park renovation company) with a hero quote-request form that saves leads to the database (`POST /api/leads` → `leads` table). Brand assets in `attached_assets/brand/`; brand palette: #1C75BC, #2EA3F2, #081B33, #F2F2F2; fonts Oswald (headings) + Poppins (body). Frontend at `artifacts/bakir-contracting` (served at `/`).

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Static Netlify uploads

- `pnpm --filter @workspace/bakir-contracting run build` runs the internal-link audit, builds the client, prerenders every canonical page, and inspects the resulting HTML without JavaScript.
- Upload the **contents of `artifacts/bakir-contracting/dist/public`** to Netlify, with `index.html`, `_redirects`, and `assets` at the upload root. The build enforces `/` as its asset base, independently of the preview environment.
- `pnpm --filter @workspace/bakir-contracting run check:prerender` checks an existing build's route-specific metadata, content, assets, form declarations, and redirects.
- New static routes are read from `App.tsx`; article routes come from the assembled `blogPosts` list. Each page must use `usePageMetadata` so browser navigation and prerendered SEO tags remain consistent.
- The small `dist/public/prerender-manifest.json` lists generated pages. The temporary server rendering bundle is removed after the build; Netlify needs no server.
- Preview changes and new builds do not publish to the externally hosted live site; it still needs a manual Netlify upload.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
