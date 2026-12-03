---
name: nextjs-rendering
description: Rendering and data-fetching strategy for the Bogeulbogeul web on Next.js 16 with Cache Components — which pages are prerendered/ISR ('use cache' + cacheLife + generateStaticParams) vs. client-rendered (TanStack Query), server vs. client component boundaries, <Suspense> placement for cookies()/params/uncached data, TanStack Query prefetch + HydrationBoundary, cache tags and revalidation, loading/error/not-found files. ALWAYS use this skill when adding or changing a page or route, fetching data in a page, deciding "SSR or CSR?", "should this be cached?", "where do I put 'use client'?", fixing "blocking-route"/"Uncached data was accessed outside of <Suspense>" build errors, or hydration/refetch issues. Also use when reviewing route changes. Not for metadata/OG/sitemap (web-seo) or login/session (web-auth).
---

# Rendering & data fetching

## Why this matters here

The web exists mainly for two things the app can't do well: **search/share traffic** to shelters and adoption posts, and **desktop use** for logged-in sponsors. So public pages must ship full HTML fast and be cached; logged-in pages must stay correct per user and never leak into a shared cache.

Next.js 16 with Cache Components (enabled in `next.config.ts`) is different from older Next.js: there is no `export const revalidate` / `dynamic = 'force-static'`. Everything is prerendered into a static shell unless it reads request data; caching is opt-in with `'use cache'`. Read before writing code:

- `node_modules/next/dist/docs/app/getting-started/caching.md` — model
- `node_modules/next/dist/docs/app/guides/incremental-static-regeneration-cache-components.md` — ISR
- `node_modules/next/dist/docs/app/guides/authentication-with-cache-components.md` — user data
- `node_modules/next/dist/docs/app/api-reference/functions/cacheLife.md` — profiles

## 1. Pick the strategy per page

| Page (feature spec)                                            | Strategy                            | Cache                                                            |
| -------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------- |
| Home, shelter list, shelter intro                              | A. Cached server render (ISR)       | `cacheLife('hours')`                                             |
| Adoption list (urgent section first), animal detail            | A. Cached server render (ISR)       | `cacheLife('minutes')` — urgent/euthanasia status changes matter |
| Adoption list filters / infinite scroll                        | B. ISR first page + hydration       | same as A for page 1                                             |
| Adoption application form, shelter onboarding form             | A shell + client form (`web-forms`) | static shell                                                     |
| "후원 중" badge / CTA on a public page                         | D. Client island                    | none (per user)                                                  |
| Chat, live, replay, community, my page, sponsorship management | C. Client-rendered (CSR)            | TanStack Query only                                              |

Rule of thumb: **if Google should see it, it's A/B; if it depends on who is logged in, it's C/D.** Feature-spec gating ("후원자 전용") is enforced by the API (403 + code), not by hiding pages — the UI shows a sponsor CTA on that code.

## 2. Pattern A — cached server render (ISR)

Cached fetchers live in the entity slice and carry the lifetime and tags:

```ts
// src/entities/animal/api/getAnimal.ts
import { cacheLife, cacheTag } from 'next/cache';
import { ApiError, apiFetch } from '@/shared/api';
import type { Animal } from '../model/types';

export async function getAnimal(animalId: string): Promise<Animal | null> {
  'use cache';
  cacheLife('minutes');
  cacheTag('animal', `animal:${animalId}`);
  try {
    return await apiFetch<Animal>(`/animals/${animalId}`);
  } catch (error) {
    // 404는 캐시해도 되는 정상 결과(없는 동물). 그 외 오류는 캐시하지 않도록 다시 던진다
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
```

- Never read `cookies()`/`headers()` or user-specific data inside `'use cache'` — the result is shared by every visitor. Arguments become the cache key, so pass only public inputs (ids, filters, locale).
- Locale-dependent data: pass the locale as an argument (`await getLocale()` outside, then `getShelter(id, locale)`).
- Only import cached fetchers from server components.

Page: await `params` **inside** a `<Suspense>` child, so unlisted ids still get an instant App Shell and are upgraded after the first visit:

```tsx
// src/pages/animal-detail/ui/AnimalDetailPage.tsx
export function AnimalDetailPage(props: PageProps<'/[locale]/animals/[animalId]'>) {
  return (
    <Suspense fallback={<AnimalDetailSkeleton />}>
      <AnimalDetail params={props.params} />
    </Suspense>
  );
}

async function AnimalDetail({ params }: Pick<PageProps<'/[locale]/animals/[animalId]'>, 'params'>) {
  const { animalId } = await params;
  const animal = await getAnimal(animalId);
  if (!animal) notFound();
  return <AnimalProfile animal={animal} />;
}

// prerender only what's worth it (urgent animals); the rest is generated on first visit
export async function generateStaticParams() {
  const urgent = await getUrgentAnimals();
  return urgent.map((a) => ({ animalId: a.id }));
}
```

Links to unlisted detail pages that should be instant use `prefetch={true}` (a default `Link` prefetches only the shell).

## 3. Pattern B — ISR first page + client hydration

When a public list also needs client interaction (filters, infinite scroll), prefetch page 1 on the server into TanStack Query and hydrate it, so HTML has content and the client doesn't refetch:

```ts
// src/entities/animal/api/animalQueries.ts — shared by server and client
export const animalQueries = {
  list: (filters: AnimalFilters) =>
    queryOptions({
      queryKey: animalKeys.list(filters),
      queryFn: () => apiFetch<AnimalPage>(`/animals?${toSearchParams(filters)}`),
    }),
};
```

```tsx
// server component (page/widget)
async function AdoptionListSection({ filters }: { filters: AnimalFilters }) {
  'use cache';
  cacheLife('minutes');
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery(animalQueries.list(filters));
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AdoptionGrid filters={filters} /> {/* 'use client', useQuery(animalQueries.list(filters)) */}
    </HydrationBoundary>
  );
}
```

The server prefetch and the client hook must use the **same `queryOptions`** — a different key means a second request and a flash. Filters come from `searchParams` (request-time), so read them in a parent inside `<Suspense>` and pass them in.

## 4. Pattern C — client-rendered (logged-in)

- Route group `app/[locale]/(member)/…` for chat, live, community, my page. The page/route file stays a server component that renders one client widget; data comes from `useQuery`/`useSuspenseQuery` with `apiFetch` (cookie auth).
- Don't prefetch user data on the server "for speed" by default — it makes the route request-time and risks caching mistakes. If a server prefetch is really needed, use `serverApiFetch` inside `<Suspense>`, never `'use cache'`.
- Session state and redirects: see `web-auth`.
- Real-time (socket.io) and video (`hls.js`) live in client components; clean up in effect cleanup (`socket.off`, `hls.destroy()`).

## 5. Pattern D — user-specific island on a public page

Keep the page cached and render the per-user bit as a small client component (`useQuery` for "내 후원 상태") with a neutral fallback. The cached HTML stays identical for everyone.

## 6. `'use client'` placement

- Pages, layouts, and widgets that only arrange content stay server components.
- Put `'use client'` on the leaf that needs state/effects/handlers/browser APIs. Pass server data as serializable props (no functions, class instances, or `Date` objects — send ISO strings).
- Context providers live in `src/core/providers` (already: next-intl, TanStack Query).

## 7. Special files and errors

- `loading.tsx` = a `<Suspense>` at the segment edge; prefer inline `<Suspense>` for finer shells.
- `error.tsx` (client) for route-level failures; show an i18n message, never the server `message`.
- `notFound()` when the API returns 404 for an id; add `not-found.tsx` for a branded page.

## 8. Revalidation

- Time-based: the `cacheLife` profile on each fetcher.
- On-demand (when the NestJS server changes an animal's status, e.g. adopted/euthanasia scheduled): a Route Handler `app/api/revalidate/route.ts` protected by a shared secret (server env, no `NEXT_PUBLIC_`) calling `revalidateTag('animal:<id>', 'max')`. Coordinate the webhook with the server team before building it.

## 9. Verify

Run `npm run build` and read the route table:

- `○` static / `◐` partial prerender (static shell + streamed parts) are expected for public pages.
- A public page that comes out `ƒ` (fully dynamic), or a build error like "Uncached data was accessed outside of `<Suspense>`", means request-time data leaked above a boundary — fix it, don't silence it.
- For logged-in pages, `◐` with a client widget is normal.

Write the route → mark mapping in the PR body for new pages.
