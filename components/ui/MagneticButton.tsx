'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { gsap } from '@/lib/gsap';
import { isTouch, prefersReducedMotion, cn } from '@/lib/utils';

type Props = { href: string; children: React.ReactNode; className?: string; strength?: number };

/** Large round link: pulled toward the pointer, floods orange from the centre, arrow flies out on hover. */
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

  const label = typeof children === 'string' ? children.replace(/\s*[→↗↑]\s*$/, '') : children;

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={move}
      onMouseLeave={leave}
      className={cn(
        'group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full border-2 border-cream bg-cream font-display font-extrabold uppercase text-blueberry transition-colors duration-300 hover:text-cream active:scale-95',
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-blueberry transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/btn:scale-100"
      />
      <span ref={inner} className="relative z-10 flex flex-col items-center gap-1">
        <span>{label}</span>
        <span className="relative block h-[1.1em] w-[1.1em] overflow-hidden">
          {[0, 1].map((k) => (
            <svg
              key={k}
              viewBox="0 0 24 24"
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn(
                'absolute inset-0 h-full w-full -rotate-45 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]',
                k === 0 ? 'group-hover/btn:translate-x-[130%] group-hover/btn:-translate-y-[130%]' : '-translate-x-[130%] translate-y-[130%] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0',
              )}
            >
              <path d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          ))}
        </span>
      </span>
    </Link>
  );
}
