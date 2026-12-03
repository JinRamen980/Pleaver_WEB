// NEXT_PUBLIC_ 값은 빌드 시 브라우저 번들에 포함된다. 비밀 키는 접두사 없이 서버 코드에서만 읽을 것.
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';
export const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? API_URL;
// metadataBase, sitemap, OG 이미지 절대 경로에 사용
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3001';
