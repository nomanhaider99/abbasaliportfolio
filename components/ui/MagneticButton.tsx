'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { gsap } from '@/lib/gsap';
import { isTouch, prefersReducedMotion, cn } from '@/lib/utils';

type Props = { href: string; children: React.ReactNode; className?: string; strength?: number };

/** Large pill link whose label and body are pulled toward the pointer. */
export default function MagneticButton({ href, children, className, strength = 0.35 }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  const move = (e: React.MouseEvent) => {
    if (isTouch() || prefersReducedMotion() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    gsap.to(ref.current, { x, y, duration: 0.5, ease: 'power3.out' });
    gsap.to(inner.current, { x: x * 0.4, y: y * 0.4, duration: 0.5, ease: 'power3.out' });
  };
  const leave = () => {
    gsap.to([ref.current, inner.current], { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' });
  };

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={move}
      onMouseLeave={leave}
      className={cn(
        'inline-flex items-center justify-center rounded-full border-2 border-cream bg-cream font-display font-extrabold uppercase text-blueberry transition-colors duration-300 hover:bg-blueberry hover:text-cream',
        className,
      )}
    >
      <span ref={inner} className="block">
        {children}
      </span>
    </Link>
  );
}
