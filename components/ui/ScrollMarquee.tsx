'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';

type Props = {
  items: string[];
  className?: string;
  /** 1 = moves left, -1 = moves right */
  direction?: 1 | -1;
  separator?: string;
  /** seconds for one loop at rest */
  duration?: number;
  inverted?: boolean;
};

/** Marquee that speeds up with scroll velocity and reverses when you scroll back up. */
export default function ScrollMarquee({
  items,
  className,
  direction = 1,
  separator = '•',
  duration = 28,
  inverted = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !track.current) return;
    const tween = gsap.fromTo(
      track.current,
      { xPercent: direction === 1 ? 0 : -50 },
      { xPercent: direction === 1 ? -50 : 0, duration, ease: 'none', repeat: -1 },
    );
    let idle: ReturnType<typeof setTimeout>;
    ScrollTrigger.create({
      onUpdate: (self) => {
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 5);
        gsap.to(tween, { timeScale: self.direction * boost, duration: 0.25, overwrite: true });
        clearTimeout(idle);
        idle = setTimeout(() => gsap.to(tween, { timeScale: self.direction, duration: 0.8, overwrite: true }), 120);
      },
    });
    return () => clearTimeout(idle);
  }, root);

  const set = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-4 md:px-8">{t}</span>
          <span>{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={root}
      className={cn(
        'flex overflow-hidden whitespace-nowrap py-3 font-display text-2xl font-extrabold uppercase md:py-5 md:text-5xl',
        inverted ? 'inverted bg-blueberry text-cream' : 'border-y-2 border-ink bg-cream text-ink',
        className,
      )}
    >
      <div ref={track} className="flex will-change-transform">
        {set()}
        {set(true)}
        {set(true)}
        {set(true)}
      </div>
    </div>
  );
}
