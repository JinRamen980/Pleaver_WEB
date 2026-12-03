import { API_URL } from '@/shared/config';

// 서버 공통 응답 형식. 화면 분기는 code로 하고 message는 사용자에게 그대로 보여주지 않는다.
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type ApiFetchOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

/**
 * 브라우저·서버 공용 API 호출.
 * - JWT는 httpOnly 쿠키로 오가므로 credentials: 'include' 로 쿠키를 함께 보낸다 (localStorage 사용 안 함).
 * - 공개 데이터(SSR·ISR)는 'use cache' 함수 안에서 호출하고, 로그인 데이터는 클라이언트 훅에서 호출한다.
 */
export async function apiFetch<T>(path: string, { body, headers, ...init }: ApiFetchOptions = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    ...init,
    headers: {
      ...(body !== undefined && { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // TODO: API명세서 확정 후 401 응답 시 토큰 재발급(/auth/refresh) 후 재시도 로직 추가
  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as {
      code?: string;
      message?: string;
    } | null;
    throw new ApiError(
      response.status,
      error?.code ?? 'UNKNOWN',
      error?.message ?? response.statusText,
    );
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
