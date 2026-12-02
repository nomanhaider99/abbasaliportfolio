'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { isTouch, prefersReducedMotion } from '@/lib/utils';

/** Blueberry circle cursor. Grows over links, shows "VIEW" over [data-cursor="view"]. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState<'idle' | 'link' | 'view'>('idle');

  useEffect(() => {
    if (isTouch() || prefersReducedMotion()) return;
    document.documentElement.classList.add('has-cursor');
    const el = dot.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });

    const move = (e: PointerEvent) => {
      gsap.to(el, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const view = t.closest<HTMLElement>('[data-cursor]');
      if (view) {
        setLabel(view.dataset.cursor!.toUpperCase());
        setMode('view');
      } else if (t.closest('a,button,input,textarea,[role="button"]')) {
        setLabel('');
        setMode('link');
      } else {
        setLabel('');
        setMode('idle');
      }
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  const size = mode === 'view' ? 96 : mode === 'link' ? 48 : 16;
  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[150] hidden items-center justify-center rounded-full border-2 border-cream bg-blueberry font-mono text-xs font-bold text-cream md:flex"
      style={{ width: size, height: size, transition: 'width .3s, height .3s' }}
    >
      {mode === 'view' && label}
    </div>
  );
}
