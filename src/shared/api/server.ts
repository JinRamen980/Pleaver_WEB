import 'server-only';
import { cookies } from 'next/headers';
import { apiFetch } from './client';

/**
 * 서버 컴포넌트에서 로그인 사용자 데이터를 미리 받을 때 사용 (요청의 쿠키를 API 서버로 전달).
 * cookies()를 읽으므로 'use cache' 안에서 호출하지 말고, 호출하는 컴포넌트를 <Suspense>로 감쌀 것.
 */
export async function serverApiFetch<T>(path: string, init?: Parameters<typeof apiFetch>[1]) {
  const cookieHeader = (await cookies()).toString();
  return apiFetch<T>(path, {
    ...init,
    headers: { ...init?.headers, ...(cookieHeader && { cookie: cookieHeader }) },
  });
}
