'use client';
import { useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';
import { Scribble } from './Doodles';

/** Inline wrapper: draws a hand-made mark around/under its children as it scrolls into view. */
export default function Marked({
  children,
  variant = 'underline',
  className,
  markClassName,
  delay = 0.2,
}: {
  children: ReactNode;
  variant?: 'underline' | 'circle' | 'zigzag';
  className?: string;
  markClassName?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const path = ref.current?.querySelector<SVGPathElement>('path');
    if (!path || prefersReducedMotion()) return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.1,
      delay,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
    });
  }, ref);

  const pos =
    variant === 'circle'
      ? '-inset-x-[8%] -inset-y-[12%] h-[124%] w-[116%]'
      : 'inset-x-0 -bottom-[0.12em] h-[0.3em] w-full';

  return (
    <span ref={ref} className={cn('relative inline-block', className)}>
      {children}
      <Scribble variant={variant} className={cn(pos, markClassName)} />
    </span>
  );
}
