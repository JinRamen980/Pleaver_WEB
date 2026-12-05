'use client';

import { usePathname } from '@/shared/i18n';
import { NavLinks } from './NavLinks';

export function HeaderNav() {
  const pathname = usePathname();

  return <NavLinks pathname={pathname} />;
}
