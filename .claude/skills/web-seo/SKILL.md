---
name: web-seo
description: SEO and share-preview rules for the Bogeulbogeul web — generateMetadata per public page (title, description, canonical, hreflang alternates for ko/en), dynamic OG images for adoption posts and shelters (opengraph-image.tsx / ImageResponse), sitemap.ts and robots.ts, JSON-LD structured data, noindex for logged-in pages. ALWAYS use this skill when adding or changing a public page (shelter, adoption post, animal detail, home), when asked about "meta tags", "OG image", "share preview", "카카오톡 공유 미리보기", "sitemap", "검색 노출", "SEO", or when a review flags missing metadata. Not for rendering/caching decisions (nextjs-rendering).
---

# SEO & share previews

## Why

Adoption posts get adopted when they spread — KakaoTalk, Instagram, search. A link with no image or a generic title gets ignored. So every public page needs its own title, description, and preview image, in the visitor's language. Logged-in pages are the opposite: they must not be indexed.

Read the bundled docs before writing: `node_modules/next/dist/docs/app/api-reference/functions/generate-metadata.md`, `.../file-conventions/metadata/opengraph-image.md`, `.../sitemap.md`, `.../robots.md`, and `node_modules/next/dist/docs/app/guides/json-ld.md`.

## 1. What's already set

- Root layout (`src/core/layout/RootLayout.tsx`): `metadataBase` from `SITE_URL`, title template `%s | 보글보글`, default description and `siteName` from i18n.
- `app/robots.ts`: disallows logged-in areas; `app/sitemap.ts`: home only (extend it).
- Locales: `ko` (no prefix, default), `en` (`/en/...`).

## 2. Every public page

Export `generateMetadata` from the page slice (re-exported by the route file). Reuse the **same cached fetcher** as the page, so metadata adds no extra API call:

```tsx
export async function generateMetadata(
  props: PageProps<'/[locale]/animals/[animalId]'>,
): Promise<Metadata> {
  const { animalId } = await props.params;
  const [animal, t] = await Promise.all([getAnimal(animalId), getTranslations('animal')]);
  if (!animal) return { title: t('notFoundTitle') };

  const path = `/animals/${animalId}`;
  return {
    title: t('metaTitle', { name: animal.name, shelter: animal.shelterName }),
    description: t('metaDescription', { name: animal.name, breed: animal.breed }),
    alternates: {
      canonical: path,
      languages: { ko: path, en: `/en${path}`, 'x-default': path },
    },
    openGraph: { type: 'article' },
  };
}
```

- Text comes from i18n keys (with ICU arguments), not string concatenation.
- `canonical` + `languages` on every public page — `ko` has no prefix, `en` has `/en`. Build them with a small helper in `@/shared/lib` once there are a few pages, instead of repeating.
- Description: one sentence, ≤ ~110 Korean characters, containing the animal/shelter name and region.
- Urgent animals (euthanasia scheduled): put the status in the title so the preview shows urgency.

## 3. OG images

- Animal detail / adoption post / shelter: `opengraph-image.tsx` next to the page route (re-exporting from the page slice, like other route files), built with `ImageResponse` from `next/og`: animal photo, name, shelter, urgency badge, logo. Size 1200×630.
- Fonts: load a Korean font file for `ImageResponse` (system fonts are not available there) — otherwise Korean renders as boxes.
- Fetch through the same cached fetcher. Set `alt` via the exported `alt` or `generateImageMetadata`.
- Static default `app/opengraph-image.png` for pages without their own (add once the design exists).

## 4. Sitemap & robots

- `app/sitemap.ts`: add shelters and listed animals from the API (cached fetcher, `cacheLife('hours')`), each with `alternates.languages`. If it grows past ~50k URLs, split with `generateSitemaps`.
- Exclude adopted animals after a period, and anything behind login.
- When a new logged-in area is added, add its path to `disallow` in `app/robots.ts` **and** set `robots: { index: false }` in its layout metadata (robots.txt alone doesn't stop indexing of linked pages).

## 5. Structured data

On animal detail, add JSON-LD in a `<script type="application/ld+json">` (see the json-ld guide; escape `<` to prevent injection). Shelters: `Organization` / `AnimalShelter`. Keep it in a small server component in the page slice.

## 6. Verify

- `npm run build && npm start`, then run the web-qa smoke script on the page paths (`.claude/skills/web-qa/scripts/smoke.mjs`) — it checks `<title>`, description, `og:*`, canonical, and hreflang per URL.
- Share-preview debuggers (Kakao, Facebook) need a deployed URL — note it in the PR as a post-deploy check.
