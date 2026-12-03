---
name: web-auth
description: Authentication and web security for the Bogeulbogeul web — social login via OAuth redirect (Google, Kakao, Naver, Apple) and email login, JWT in httpOnly cookies (never localStorage), session hook (useMe), 401 refresh-and-retry, logout cleanup, member-only route groups, redirect allowlist, CSRF/SameSite, socket auth, env-var secrecy, plus the web-only integrations that touch credentials or money (PG billing for sponsorship, FCM web push). ALWAYS use this skill when working on login/logout/signup, "로그인", "소셜 로그인", "토큰", "쿠키", "세션", "인증", protected pages, payment/billing ("결제", "후원 결제", "토스페이먼츠"), web push ("푸시 알림"), or reviewing anything that reads cookies or handles user data. Not for form validation details (web-forms).
---

# Auth & web security

## Principles (why)

- **Tokens are never readable by JS.** The API server sets access/refresh JWTs as `httpOnly; Secure; SameSite=Lax` cookies. XSS then can't steal them. So: no `localStorage`/`sessionStorage`/Zustand for tokens, no `Authorization` header built in the browser.
- **The API decides access.** UI checks (hiding buttons, redirecting) are UX only. "후원자 전용" is enforced by the server's 403 + `code`; the web reacts to the code.
- **User data never enters a shared cache.** Nothing that depends on the cookie goes inside `'use cache'` (see `nextjs-rendering`).

## 1. Cookie domain (decide with the server team before the first login feature)

Cookies set by the API must also reach the web origin for SSR prefetch and for `credentials: 'include'` to work across origins. Options — pick one and record it in the PR:

1. **Same-site subdomains** (recommended for production): `www.<domain>` + `api.<domain>`, cookie `Domain=.<domain>`. API CORS allows the web origin with credentials.
2. **Proxy through the web**: Next `rewrites` `/api/:path*` → API server, so cookies are first-party on the web origin. Simplest locally; adds a hop in production.

Until decided, code against `apiFetch` (`credentials: 'include'`) only — both options work with it.

## 2. Login flows

**Social (OAuth redirect)** — the server owns the OAuth exchange; the web only starts and finishes it:

1. Login button → full-page navigation to `${API_URL}/auth/{provider}?returnTo=<path>` (not `fetch`).
2. Provider → API callback → API sets cookies → redirects to `${SITE_URL}/auth/callback?returnTo=<path>` (or an error code).
3. Web callback page (client) invalidates the `me` query and navigates to `returnTo`.

`returnTo` must be a **relative path** starting with a single `/` (reject `//`, `http`, `\`) — otherwise it's an open redirect. Validate it in one helper in `@/shared/lib` and use it on both ends.

**Email**: a `web-forms` form → `POST /auth/login` via `apiFetch` → server sets cookies → invalidate `me`. Signup collects nickname, birth date (under-14 blocked), terms consent — schema rules in `web-forms`.

## 3. Session in the UI

- `entities/user`: `userQueries.me()` → `GET /users/me`. 401 → `null` (logged out), not an error screen.
- `useMe()` in client components for header/profile/CTA. Don't mirror the user into Zustand.
- Member-only pages: route group `app/[locale]/(member)/` with a client guard that redirects to login with `returnTo` when `me` is `null`, and `robots: { index: false }` in its layout metadata.
- Optional fast path: `proxy.ts` may redirect to login when the auth cookie is absent (compose with the next-intl middleware; it can't validate the token, so the client guard stays).

## 4. Refresh & logout

- `apiFetch` on 401: call `POST /auth/refresh` **once**, shared by concurrent requests (single-flight promise), then retry the original request; if refresh fails → treat as logged out. (Implement when the API spec fixes the endpoint — the TODO in `src/shared/api/client.ts`.)
- Logout: `POST /auth/logout` → `queryClient.clear()` → `getSocket().disconnect()` → navigate home. All three, or the next user on a shared PC sees stale data.

## 5. CSRF & requests

- `SameSite=Lax` blocks cross-site POSTs with cookies in modern browsers; the server should additionally verify `Origin` on state-changing requests. Never make state-changing endpoints `GET`.
- Socket: `getSocket()` uses `withCredentials: true`; the server authenticates the handshake from the cookie. Connect after login, disconnect on logout.

## 6. Env vars & server-only code

- `NEXT_PUBLIC_*` is public (shipped in JS). Secrets (revalidation secret, PG secret key) have no prefix and are read only in server files.
- Files that read secrets or cookies import `server-only` so a client import fails the build.
- Never log tokens, cookies, or personal data (adoption forms contain address/phone).

## 7. Payments (PG billing) — undecided, build only after the decision

The web sponsors through a PG recurring billing (Toss Payments etc.), while the server keeps **one subscription per user regardless of channel** (App Store / Google Play / PG). Whether to open web sponsorship ("웹 자유 후원") is still a product decision — confirm with the user before starting.

When built: the PG's client SDK/widget collects card data (never our inputs) → success/fail redirect pages → web sends the `authKey`/`customerKey` to our API → **server** issues the billing key and charges. The web never sees the PG secret key or the billing key.

## 8. Web push (FCM) — undecided

When built: `public/firebase-messaging-sw.js`, VAPID public key via `NEXT_PUBLIC_`, ask permission only after a user action (e.g. "알림 받기" button), send the token to the API, delete it on logout.

## Review checklist

- [ ] No token/cookie values in JS state, storage, logs, or URLs
- [ ] No cookie-dependent data inside `'use cache'`
- [ ] Redirect targets validated as relative paths
- [ ] Logout clears query cache and socket
- [ ] Member pages are noindex and handle `me = null`
- [ ] Secrets only in server files without `NEXT_PUBLIC_`
