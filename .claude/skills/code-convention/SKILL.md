---
name: code-convention
description: Code conventions for the Bogeulbogeul (Pleaver) user web — FSD folder structure and layer rules on Next.js, route files, naming, TypeScript, server vs. client components, Tailwind v4 + shadcn/ui styling, state management (TanStack Query, Zustand), API calls, import order, next-intl i18n, env vars. ALWAYS read this skill before creating, changing, or reviewing pages, routes, components, hooks, APIs, or stores in this repo, and when asked structural questions like "where should this go?", "should this be a client component?", or "how should I name this?". Also use for refactors, feature additions, and review rework. Rendering/caching decisions go deeper in `nextjs-rendering`; SEO in `web-seo`; auth in `web-auth`; forms in `web-forms`.
---

# Bogeulbogeul web code conventions

Source: Notion "컨벤션 > Front-end" (shared with the app), adapted to Next.js. ESLint, Steiger, and Prettier check most of these rules, so always run the checks. Follow the rules the tools cannot check (layer placement, naming, server/client split, state principles) yourself.

```bash
npm run lint && npm run lint:fsd && npm run typecheck && npm run build
```

Code comments may be Korean (team language). Comments explain **why**, not what.

**Next.js 16 differs from your training data.** Before using any Next.js API, read the matching guide under `node_modules/next/dist/docs/` (see `AGENTS.md`).

## 1. Folder structure (FSD)

```txt
app/                 # Next.js routes — only re-export from src/
  [locale]/          # root layout (locale is a root param)
pages/               # stays EMPTY (keeps Next from treating src/pages as Pages Router)
proxy.ts             # next-intl locale handling (was middleware.ts)
src/
  core/              # root layout, global providers, global styles (FSD "app" layer)
  pages/             # one page (ShelterDetailPage, AdoptionListPage)
  widgets/           # large page blocks (AnimalGrid, ChatRoom)
  features/          # one user action, verb-noun (apply-adoption, subscribe-shelter)
  entities/          # business data, nouns (shelter, animal, adoption, message)
  shared/            # domain-agnostic code (api, ui, lib, config, i18n)
```

The FSD `app` layer is `src/core` because the name collides with Next's `app/`. Slice names are the same as the app repo (`entities/animal` here = `entities/animal` there) so the two codebases stay mappable.

**Layer rules** — one-way dependencies keep the blast radius of a change predictable.

- Import only downward: `core → pages → widgets → features → entities → shared`
- No imports between slices of the same layer. Compose them in a higher layer.
- Outside a slice, import only through its public API (`index.ts`): `@/entities/animal` ○, `@/entities/animal/ui/AnimalCard` ✕. `shared` segments are the exception (`@/shared/api/server`).
- Segments inside a slice: only `ui` / `model` / `api` / `lib` / `config`.
- A slice's `index.ts` is imported by both server and client components, so nothing exported from it may import `server-only`, `next/headers`, or `next/root-params`. Write cached fetchers with plain `apiFetch` (works on both sides). Code that must read the user's cookie on the server uses `@/shared/api/server` directly inside a page/widget server component, not inside an entity's public API.

**Route files only re-export.** Everything Next needs from the route (`default`, `generateMetadata`, `generateStaticParams`) is exported from the page slice:

```tsx
// app/[locale]/shelters/[shelterId]/page.tsx
export {
  ShelterDetailPage as default,
  generateMetadata,
  generateStaticParams,
} from '@/pages/shelter-detail';
```

Special files (`loading.tsx`, `error.tsx`, `not-found.tsx`, `opengraph-image.tsx`) follow the same rule.

**Where does it go?** No domain knowledge → `shared`; one piece of data and its display → `entities`; something the user does → `features`; a UI block combining several → `widgets`; a whole page → `pages`.

```txt
entities/animal/
  api/       # getAnimal(), getAnimals() cached fetchers, animalKeys, query options
  model/     # types, client hooks, stores
  ui/        # AnimalCard.tsx
  index.ts   # public API
```

## 2. Naming

| Target              | Rule                                     | Example                        |
| ------------------- | ---------------------------------------- | ------------------------------ |
| Component file/name | PascalCase                               | `AnimalCard.tsx`               |
| Hook                | `use` + camelCase                        | `useAdoptionList.ts`           |
| Util / API function | camelCase                                | `formatDate.ts`, `getAnimal()` |
| Constant            | UPPER_SNAKE_CASE                         | `MAX_REPLY_LENGTH`             |
| Type                | PascalCase, props are `<Component>Props` | `AnimalCardProps`              |
| Zod schema          | camelCase + `Schema`                     | `adoptionApplicationSchema`    |
| boolean             | `is`/`has`/`can` prefix                  | `isUrgent`, `hasSubscription`  |
| Events              | handlers `handle*`, props `on*`          | `handleSubmit` / `onSubmit`    |
| Zustand store       | `use` + name + `Store`                   | `useChatUiStore`               |
| FSD slice folder    | kebab-case, features are verb-noun       | `apply-adoption`               |
| Route folder        | kebab-case, dynamic segment camelCase    | `shelters/[shelterId]`         |

shadcn/ui files in `src/shared/ui` keep the kebab-case names shadcn generates (`button.tsx`) — don't rename them, it breaks `ui:add` updates.

## 3. TypeScript

- `strict: true`, no `any` — take `unknown` and narrow.
- `type` for object types, not `interface` (ESLint enforces; only module augmentation like `global.d.ts` may use `interface`).
- String unions instead of `enum`: `type AnimalStatus = 'PROTECTED' | 'LISTED' | 'ADOPTED' | 'EUTHANASIA_SCHEDULED'`
- API request/response types use the API spec field names as-is (camelCase).
- Use Next's global helpers for route props: `PageProps<'/[locale]/shelters/[shelterId]'>`, `LayoutProps<...>` (generated by `npm run typecheck`).

## 4. Components

```tsx
type AnimalCardProps = {
  animal: Animal;
  onSelect?: (id: string) => void;
};

export function AnimalCard({ animal, onSelect }: AnimalCardProps) {
  return (
    <article className="rounded-xl border p-4">
      <h3 className="text-base font-semibold">{animal.name}</h3>
    </article>
  );
}
```

- Function declarations + named exports. `export default` only exists in route files (as a re-export).
- One component per file; split past ~200 lines.
- **Server component by default.** Add `'use client'` only on the smallest leaf that needs state, effects, event handlers, or browser APIs — never on a page or layout. Pass server-fetched data down as props.
- Images: `next/image` with `alt` (i18n text). Links: `Link` from `@/shared/i18n` (ESLint blocks `next/link`) so the locale prefix is kept.
- Semantic HTML first (`button`, `a`, `label`), not clickable `div`s.

## 5. Styling (Tailwind v4 + shadcn/ui)

- Style with `className`. Tokens live in `src/core/styles/globals.css` (`@theme` and CSS variables) — there is no `tailwind.config.js`.
- Use tokens (`bg-primary`, `text-muted-foreground`). Avoid arbitrary values (`bg-[#123456]`); if a token is missing, propose adding it — and keep it in sync with the app's `tailwind.config.js`.
- Conditional classes with `cn()` from `@/shared/lib`.
- Add shadcn components only with `npm run ui:add -- <name>` (it fixes a CLI import bug). Customize them in place in `src/shared/ui`; domain-specific variants go in entities/features, not in shared/ui.

## 6. State management

| Kind                              | Tool                                | Example                           |
| --------------------------------- | ----------------------------------- | --------------------------------- |
| Public server data (SEO pages)    | Server component + cached fetcher   | shelter intro, adoption list      |
| User server data (logged-in)      | TanStack Query in client components | sponsorship status, chat messages |
| App-global client state           | Zustand                             | chat UI state, player settings    |
| Page-local state                  | `useState`                          | input values, modal open          |
| Shareable UI state (filters, tab) | URL search params                   | adoption list filters             |

- Don't copy server data into Zustand — two caches cause sync bugs.
- Zustand stores are client-only; never read them in server components. Put stores in the related slice's `model/`.
- Query keys: per-entity factories in `entities/*/api/`. Server prefetch and client hook must use the **same** key (see `nextjs-rendering`).

```ts
export const animalKeys = {
  all: ['animal'] as const,
  list: (filters: AnimalFilters) => [...animalKeys.all, 'list', filters] as const,
  detail: (id: string) => [...animalKeys.all, 'detail', id] as const,
};
```

## 7. API calls

- Only through `apiFetch` (`@/shared/api`) — it sends the httpOnly auth cookie (`credentials: 'include'`) and turns errors into `ApiError` with `code`.
- In server components that need the user's cookie, use `serverApiFetch` from `@/shared/api/server` (inside `<Suspense>`, never inside `'use cache'`).
- Queries in `entities/*/api/`, mutations in `features/*/api/`. UI calls them through hooks.
- Branch on `ApiError.code`. Never show the server `message` to users.
- No Next Server Actions or Route Handlers for business logic — the NestJS server owns it. Route Handlers are only for web-specific glue (OAuth callback, OG images, revalidation webhooks).
- Sockets via `getSocket()` (`@/shared/api`) in client components; `connect()` after login, `disconnect()`/`off()` on unmount.

## 8. Import order

React/Next → external → `@/` → relative. ESLint `import/order` fixes it. `@/` = `src/`.

## 9. i18n, env vars, misc

- All user-visible text is a next-intl key: server components `getTranslations`, client components `useTranslations`. Add keys to both `src/shared/i18n/locales/{ko,en}.json`, and use the same key path as the app when the text exists there.
- Browser-visible env vars use `NEXT_PUBLIC_`; secrets have no prefix and are read only in server code. Never commit `.env`; list keys in `.env.example`. Read env through `@/shared/config`.
- No `console.log` in commits (ESLint blocks it).
- Install packages with `npm i`; tell the user before adding anything heavy or anything tied to an undecided choice (PG, media server, FCM).
