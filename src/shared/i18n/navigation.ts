import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

// next/link, next/navigation 대신 이걸 써야 현재 언어 접두사가 유지된다
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
