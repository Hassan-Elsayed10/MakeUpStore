'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from '@/i18n/routing';
import { isChristmas } from '@/lib/season';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Keeps the season right after navigation or a language switch, and ends it in tabs left open. */
export function SeasonSync() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
    const sync = () => {
      const root = document.documentElement;
      if (isChristmas() && !isAdmin) root.dataset.season = 'christmas';
      else delete root.dataset.season;
    };
    sync();
    const timer = window.setInterval(sync, 60_000);
    return () => window.clearInterval(timer);
  }, [pathname]);

  return null;
}
