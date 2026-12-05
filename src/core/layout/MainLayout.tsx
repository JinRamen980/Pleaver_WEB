import type { ReactNode } from 'react';
import { Header } from '@/widgets/header';

type MainLayoutProps = {
  children: ReactNode;
};

// 상단 GNB가 있는 화면(채팅·커뮤니티) 공통 레이아웃
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">{children}</main>
    </>
  );
}
