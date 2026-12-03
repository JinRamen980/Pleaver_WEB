import type { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { QueryProvider } from './QueryProvider';

type AppProviderProps = {
  children: ReactNode;
};

// 서버 컴포넌트. NextIntlClientProvider는 서버의 locale·messages를 클라이언트 컴포넌트로 넘겨준다
export function AppProvider({ children }: AppProviderProps) {
  return (
    <NextIntlClientProvider>
      <QueryProvider>{children}</QueryProvider>
    </NextIntlClientProvider>
  );
}
