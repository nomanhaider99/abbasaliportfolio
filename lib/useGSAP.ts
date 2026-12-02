'use client';
import { useEffect, type RefObject } from 'react';
import { gsap } from './gsap';

/** Run a GSAP setup inside a scoped context; reverts (kills ScrollTriggers) on unmount. */
export function useGSAP(
  setup: (ctx: gsap.Context) => void | (() => void),
  scope: RefObject<Element | null>,
  deps: unknown[] = [],
) {
  useEffect(() => {
    const ctx = gsap.context((c) => setup(c), scope.current ?? undefined);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
