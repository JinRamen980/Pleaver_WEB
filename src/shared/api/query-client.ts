import { isServer, QueryClient } from '@tanstack/react-query';

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      // SSR로 받은 데이터를 클라이언트에서 바로 다시 요청하지 않도록 staleTime을 0보다 크게 둔다
      queries: { retry: 1, staleTime: 60 * 1000 },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

// 서버: 요청마다 새 QueryClient (사용자 간 데이터 공유 방지) / 브라우저: 싱글턴
export function getQueryClient() {
  if (isServer) return makeQueryClient();
  browserQueryClient ??= makeQueryClient();
  return browserQueryClient;
}
