'use client';

import { useSyncExternalStore } from 'react';

let ready = false;
const listeners = new Set<() => void>();

export function markSplashReady() {
  ready = true;
  listeners.forEach(listener => listener());
}

export function useSplashReady() {
  return useSyncExternalStore(
    listener => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    () => ready,
    () => false,
  );
}
