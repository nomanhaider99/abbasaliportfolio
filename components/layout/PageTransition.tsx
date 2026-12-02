'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useAnimationControls } from 'framer-motion';

const names: Record<string, string> = { '/': 'Home', '/work': 'Work', '/about': 'About', '/contact': "Let's Talk" };
const nameFor = (p: string) => names[p] ?? (p.startsWith('/work/') ? 'Project' : '');

/**
 * Blueberry curtain wipe between routes. Internal link clicks are intercepted:
 * curtain covers the screen, route changes, curtain lifts away.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const controls = useAnimationControls();
  const [label, setLabel] = useState('');
  const busy = useRef(false);
  const pending = useRef<string | null>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    controls.set({ y: '100%' });
  }, [controls]);

  // When the route actually changes, lift the curtain.
  useEffect(() => {
    if (pending.current === null) return;
    pending.current = null;
    controls
      .start({ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.15 } })
      .then(() => {
        controls.set({ y: '100%' });
        busy.current = false;
      });
  }, [pathname, controls]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      if (a.dataset.shared) return; // project covers use their own shared-element expand
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // hash / same page: let it through
      if (reduce.current) return; // plain navigation
      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      pending.current = url.pathname;
      setLabel(nameFor(url.pathname));
      controls.set({ y: '100%' });
      controls
        .start({ y: 0, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } })
        .then(() => router.push(url.pathname + url.search + url.hash));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [controls, router]);

  return (
    <>
      {children}
      <motion.div
        aria-hidden
        animate={controls}
        initial={{ y: '100%' }}
        className="inverted pointer-events-none fixed inset-0 z-[180] flex items-center justify-center bg-blueberry"
      >
        <span className="display text-[clamp(3rem,12vw,12rem)] leading-none text-cream">{label}</span>
      </motion.div>
    </>
  );
}
