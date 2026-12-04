'use client';

import Image from 'next/image';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { markSplashReady } from '@/lib/splash-ready';

const STORAGE_KEY = 'element72:splash-seen';
const subscribe = () => () => {};
const getSeen = () => {
  try { return sessionStorage.getItem(STORAGE_KEY) === '1'; }
  catch { return false; }
};

export function BrandSplash() {
  const seen = useSyncExternalStore(subscribe, getSeen, () => false);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (seen || done) markSplashReady();
  }, [seen, done]);

  useEffect(() => {
    if (seen) return;
    const storefront = document.getElementById('storefront');
    if (storefront) storefront.inert = true;
    let cancelled = false;
    let exiting = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const schedule = (callback: () => void, delay: number) => {
      const timer = setTimeout(callback, delay);
      timers.add(timer);
    };
    const dismiss = () => {
      if (cancelled || exiting) return;
      exiting = true;
      setLeaving(true);
      schedule(() => {
        if (storefront) storefront.inert = false;
        try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch { /* Storage is optional. */ }
        setDone(true);
      }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300);
    };
    const hero = document.querySelector<HTMLImageElement>('#home-hero img');
    const ready = Promise.allSettled([document.fonts.ready, hero?.decode() ?? Promise.resolve()]);
    const minimum = new Promise<void>(resolve => schedule(resolve, 600));
    Promise.all([ready, minimum]).then(dismiss);
    // Never wait indefinitely for a font or image on a slow connection.
    schedule(dismiss, 2400);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      if (storefront) storefront.inert = false;
    };
  }, [seen]);

  if (seen || done) return null;
  return (
    <div className={`brand-splash fixed inset-0 z-[100] flex min-h-[100dvh] flex-col items-center justify-center bg-paper px-8 text-ink ${leaving ? 'brand-splash-leaving' : ''}`} role="status" aria-label="Loading Element72">
      <div className="splash-mark w-full max-w-[260px]">
        <Image src="/Element72logo.png" width={346} height={37} alt="" priority className="h-auto w-full"/>
        <p className="mt-5 text-center text-[9px] uppercase tracking-[.24em] text-muted">Urban roots. Outdoor spirit.</p>
        <div className="loading-surface mt-9 h-px w-full" aria-hidden="true"/>
      </div>
      <span className="absolute bottom-10 text-[10px] uppercase tracking-[.2em] text-muted">Preparing your next good day</span>
    </div>
  );
}
