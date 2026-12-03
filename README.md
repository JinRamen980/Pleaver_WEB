# 🫧 보글보글 (Pleaver Web)

보호소의 동물들이 후원자에게 직접 근황을 보내는 유기동물 보호소 후원 플랫폼 — 사용자 웹

## 기술 스택

| 분류            | 기술                                                                           |
| --------------- | ------------------------------------------------------------------------------ |
| 프레임워크      | Next.js 16 (App Router, Cache Components) + TypeScript                         |
| 렌더링          | 공개 페이지(보호소 소개, 입양 공고, 동물 상세)는 SSR·ISR, 로그인 후 화면은 CSR |
| 폴더 구조       | FSD (앱과 같은 레이어 규칙)                                                    |
| 스타일          | Tailwind CSS v4 + shadcn/ui (Base UI)                                          |
| 서버 상태       | TanStack Query (서버에서 미리 받은 데이터 하이드레이션)                        |
| 클라이언트 상태 | Zustand                                                                        |
| 폼·검증         | React Hook Form + Zod                                                          |
| 실시간          | socket.io-client                                                               |
| 영상            | hls.js (미디어 서버 결정 후 해당 SDK 추가)                                     |
| 인증            | 소셜 로그인 OAuth 리다이렉트, JWT는 httpOnly 쿠키 (localStorage 사용 안 함)    |
| 다국어          | next-intl (ko 기본, en)                                                        |
| SEO             | Metadata API, sitemap, robots, 동적 OG 이미지                                  |
| 결제            | PG 자동결제(빌링) — PG사 미정                                                  |
| 푸시            | FCM Web Push — 미정                                                            |
| 배포            | AWS Amplify Hosting 또는 Vercel — 미정                                         |

## 시작하기

```bash
npm install
cp .env.example .env
npm run dev   # http://localhost:3001 (API 서버는 :3000)
```

## 스크립트

| 명령                       | 설명                                        |
| -------------------------- | ------------------------------------------- |
| `npm run dev`              | 개발 서버 (:3001)                           |
| `npm run build`            | 프로덕션 빌드 (라우트별 렌더링 방식 확인)   |
| `npm start`                | 빌드 결과 실행                              |
| `npm run lint`             | ESLint                                      |
| `npm run lint:fsd`         | Steiger로 FSD 규칙 검사                     |
| `npm run typecheck`        | 라우트 타입 생성 + 타입 검사                |
| `npm run format`           | Prettier 포맷                               |
| `npm run ui:add -- <이름>` | shadcn/ui 컴포넌트를 `src/shared/ui`에 추가 |

커밋 시 husky + lint-staged가 변경 파일을 자동 린트·포맷합니다.

## 폴더 구조 (FSD)

```txt
app/            # Next.js 라우트 (src를 내보내기만). [locale]이 루트 레이아웃
pages/          # 비워 둠 — src/pages가 Pages Router로 잡히는 것을 막는 용도
proxy.ts        # 언어 감지·접두사 처리 (next-intl)
src/
  core/         # 루트 레이아웃, 전역 Provider, 전역 스타일 (FSD app 레이어)
  pages/        # 화면 단위 조립
  widgets/      # 여러 features·entities를 묶은 큰 UI 블록
  features/     # 사용자 행동 단위 (동사-명사)
  entities/     # 비즈니스 데이터 단위 (명사)
  shared/       # 도메인과 무관한 공통 코드 (api, ui, lib, config, i18n)
```

- import는 위 → 아래 레이어로만: `core → pages → widgets → features → entities → shared`
- 같은 레이어의 다른 슬라이스 import 금지
- 슬라이스 밖에서는 `index.ts`(Public API)로만 import
- 경로 별칭 `@/` = `src/`

## 앱과 공유하는 것

모노레포 전환 전까지는 규칙으로 맞춥니다. UI 컴포넌트는 RN과 웹이 달라 공유하지 않습니다.

- 번역 키: `src/shared/i18n/locales/{ko,en}.json` ↔ 앱 `src/shared/i18n/locales`
- 디자인 토큰: `src/core/styles/globals.css`의 `@theme` ↔ 앱 `tailwind.config.js`

## Git 컨벤션

- 브랜치: `main`(배포), `develop`(개발 통합), `feature/{ID}-{설명}`, `fix/{ID}-{설명}`, `refactor/{설명}`, `chore/{설명}`, `hotfix/{설명}`
- `develop`에서 분기 → `develop`으로 PR (Squash merge)
- 커밋: `타입: 무엇을 했는지` (feat, fix, design, refactor, test, docs, chore)
