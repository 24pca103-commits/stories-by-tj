'use client';

import { usePathname } from 'next/navigation';

// Routes that render full-screen without the site navbar, footer and floating buttons.
const BARE_ROUTES = ['/login'];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (BARE_ROUTES.includes(pathname)) return null;
  return <>{children}</>;
}
