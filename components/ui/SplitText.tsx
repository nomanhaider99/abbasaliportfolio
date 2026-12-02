'use client';
import { useEffect, useRef, createElement } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/utils';
import { usePreloaderDone } from '@/components/layout/Preloader';

type Props = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  by?: 'char' | 'word';
  className?: string;
  delay?: number;
  stagger?: number;
  /** Wait for the preloader before playing (use for hero text). */
  waitForPreloader?: boolean;
  /** Play when scrolled into view (default true). If false, plays on mount. */
  onScroll?: boolean;
};

/** Staggered split-text reveal. Each unit is masked and slides up. */
export default function SplitText({
  text,
  as = 'span',
  by = 'char',
  className,
  delay = 0,
  stagger,
  waitForPreloader,
  onScroll = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const ready = usePreloaderDone();
  const go = !waitForPreloader || ready;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const units = el.querySelectorAll<HTMLElement>('[data-unit]');
    if (prefersReducedMotion()) {
      gsap.set(units, { yPercent: 0, opacity: 1 });
      return;
    }
    if (!go) {
      gsap.set(units, { yPercent: 110 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        units,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          delay,
          stagger: stagger ?? (by === 'char' ? 0.03 : 0.07),
          scrollTrigger: onScroll ? { trigger: el, start: 'top 90%', once: true } : undefined,
        },
      );
    }, el);
    return () => ctx.revert();
  }, [go, by, delay, stagger, onScroll, text]);

  const words = text.split(' ');
  const children = words.map((w, wi) => (
    <span key={wi} className="inline-block whitespace-nowrap">
      {by === 'char' ? (
        w.split('').map((c, ci) => (
          <span key={ci} className="inline-block overflow-hidden align-bottom" aria-hidden>
            <span data-unit className="inline-block will-change-transform">
              {c}
            </span>
          </span>
        ))
      ) : (
        <span className="inline-block overflow-hidden align-bottom" aria-hidden>
          <span data-unit className="inline-block will-change-transform">
            {w}
          </span>
        </span>
      )}
      {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
    </span>
  ));

  return createElement(as, { ref, className, 'aria-label': text }, children);
}

export { ScrollTrigger };
