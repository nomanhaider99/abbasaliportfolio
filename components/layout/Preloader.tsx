'use client';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '@/content/site';

const KEY = 'preloaded';
const listeners = new Set<() => void>();
let done = false;

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const finish = () => {
  done = true;
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {}
  listeners.forEach((l) => l());
};

/** True once the preloader has finished (or was skipped / not needed). */
export function usePreloaderDone() {
  return useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
}

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {}
    if (reduce || seen) {
      setVisible(false);
      finish();
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    const dur = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVisible(false);
    };
    raf = requestAnimationFrame(tick);
    // Safety net: rAF is paused in background tabs, so never let the overlay block the site.
    const safety = window.setTimeout(() => setVisible(false), 2500);
    const skip = () => {
      cancelAnimationFrame(raf);
      setCount(100);
      setVisible(false);
    };
    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('pointerdown', skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = '';
        finish();
      }}
    >
      {visible && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Loading"
          className="inverted fixed inset-0 z-[200] flex flex-col justify-between bg-blueberry p-5 text-cream md:p-10"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="label">Skip: click or press any key</span>
          <div className="flex items-end justify-between">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="display text-[clamp(2.5rem,10vw,10rem)] leading-none"
            >
              {site.wordmark}
            </motion.span>
            <span className="display text-[clamp(2.5rem,10vw,10rem)] leading-none tabular-nums">
              {count}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
