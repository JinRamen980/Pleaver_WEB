<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project: Bogeulbogeul user web

This is the **user-facing web** for Bogeulbogeul (Pleaver), a shelter sponsorship platform. Sibling repos: `Pleaver_APP` (Expo mobile app, same FSD rules) and `Pleaver_SERVER` (NestJS API). The web shares design tokens and translation keys with the app by convention (no monorepo yet), so keep `src/shared/i18n/locales/*.json` keys and color tokens aligned with the app.

Key facts that differ from older Next.js knowledge:

- **Cache Components is on** (`cacheComponents`, `partialPrefetching` in `next.config.ts`). ISR is `'use cache'` + `cacheLife` + `generateStaticParams`, not `export const revalidate`. Request-time APIs (`cookies()`, `headers()`, uncached fetch) must sit inside `<Suspense>`. Guide: `node_modules/next/dist/docs/app/getting-started/caching.md`.
- **`middleware.ts` is now `proxy.ts`** (root). It only imports `@/shared/i18n/routing`, never the i18n index.
- **Locale comes from `next/root-params`** (`app/[locale]` is the root layout). Don't call `setRequestLocale`.

## Commands

```bash
npm run dev          # dev server on :3001 (API server uses :3000)
npm run build        # production build — shows each route's rendering (○ static / ◐ partial / ƒ dynamic)
npm run lint         # ESLint (FSD public-API imports, import order)
npm run lint:fsd     # Steiger FSD rules
npm run typecheck    # next typegen + tsc
npm run ui:add -- <component>   # add a shadcn/ui component into src/shared/ui (never call shadcn add directly)
```

Run lint, lint:fsd, typecheck, and build before declaring any task done.

## Routing

Routes live in root `app/`. Route files only re-export from `src/` (e.g. `export { HomePage as default } from '@/pages/home';`). All other code lives in `src/` following FSD (see README). The empty root `pages/` folder must stay — without it Next.js treats FSD's `src/pages` as the Pages Router.
