---
name: web-qa
description: Verification procedure for Bogeulbogeul web changes before a PR — production build and route rendering marks vs. intended strategy, rendered-HTML smoke checks (status, lang, title, description, OG, canonical, hreflang, noindex) with a bundled script, ko/en translation key parity (and drift against the app's keys), boundary cross-checks (API types ↔ hooks ↔ components, server prefetch ↔ client query keys, Zod schema ↔ API request), cache/security leaks, and basic accessibility. ALWAYS use this skill when asked to "QA", "verify", "검증", "확인해줘", "빌드 확인", "SEO 확인", "번역 누락 확인", or in the web-qa phase of pleaver-workflow; also when re-checking after fixes. Not for writing code (fe-developer) or posting PR reviews (pr-review).
---

# Web QA

## Why

Lint and typecheck pass on code that still ships a public page as fully dynamic, leaks one user's data into a shared cache, forgets the English text, or refetches everything after hydration. These bugs live **between** files — the API type and the hook, the server prefetch and the client query, the page and its metadata — so QA reads both sides and compares, instead of checking that files exist.

Run QA after each meaningful module (e.g. entity + page), not only at the end.

## 1. Static checks

```bash
npm run lint && npm run lint:fsd && npm run typecheck && npx prettier --check .
npm run build
```

From the build route table, list every route the change touched with its mark (`○` static, `◐` partial prerender, `ƒ` dynamic) and compare with the intended strategy (`nextjs-rendering` §1). A public page marked `ƒ`, or any "Uncached data / blocking-route" error, is a failure.

## 2. Rendered HTML smoke check

After a successful build (the script starts `next start` on a free port and stops it):

```bash
MSYS_NO_PATHCONV=1 node .claude/skills/web-qa/scripts/smoke.mjs \
  --public /,/en,/animals/<known-id> --member /my --expect404 /fr
```

(`MSYS_NO_PATHCONV=1` stops Git Bash on Windows from rewriting `/en` into a file path; harmless elsewhere.)

The JSON report lists `problems` per path. Public pages need status 200, `lang`, title, description, `og:title`, canonical, hreflang, and no `noindex`; member pages need `noindex`. `og:image` is reported as a warning until OG images exist. Pages that need the API return errors when the API isn't running — say so in the report rather than marking the page broken.

## 3. Translations

```bash
node .claude/skills/web-qa/scripts/i18n-parity.mjs --app ../Pleaver_APP/src/shared/i18n/locales
```

- `missingInEn` / `missingInKo` → failure.
- `sameTextDifferentKey` / `sameKeyDifferentText` against the app → report as suggestions (the app may not be checked out next to this repo; skip `--app` then).
- Grep the diff for hard-coded user-visible Korean/English strings in `.tsx`.

## 4. Boundary cross-checks (read both sides)

| Boundary                         | Compare                                                                          |
| -------------------------------- | -------------------------------------------------------------------------------- |
| API spec ↔ entity types          | field names/optionality vs. the API spec (or server DTOs in `../Pleaver_SERVER`) |
| entity types ↔ components        | every field a component reads exists and handles `null`/empty                    |
| server prefetch ↔ client hook    | same `queryOptions`/query key; otherwise hydration refetches                     |
| mutation ↔ invalidation          | the keys invalidated after a mutation are the keys lists actually use            |
| Zod schema ↔ API request         | field names, enums, limits (age, length) match the spec                          |
| `'use cache'` functions ↔ inputs | no cookies/headers/user ids in cached scopes or cache tags                       |
| client components ↔ imports      | no `server-only`, `next/headers`, secrets reachable from `'use client'`          |
| sockets / hls.js ↔ effects       | listeners removed and players destroyed on unmount                               |

## 5. Accessibility basics

Images have `alt`, inputs have labels, interactive elements are `button`/`a`, focus is visible, form errors are announced (`aria-describedby`). Check headings order on new pages.

## 6. Optional live check

If the user wants to see it, or for UI-heavy changes: `npm run dev` and open the page in the browser (Claude in Chrome tools) for a screenshot at desktop and mobile widths. Don't do this by default.

## Report (Korean, returned to the orchestrator)

```markdown
## QA 결과: 통과 / 수정 필요

### 검사

- lint / lint:fsd / typecheck / prettier / build: 결과
- 라우트 렌더링: `/animals/[animalId]` ◐ (의도: ISR) ✅ …

### 문제 (수정 필요)

- [심각도 높음] 파일:줄 — 무엇이 어떻게 어긋나는지, 근거(양쪽 코드)

### 제안

- …

### 확인하지 못한 것

- (API 서버 미실행으로 상세 페이지 스모크 생략 등)
```

Never fix code yourself in QA — report, so the developer fixes it and the fix gets its own commit.
