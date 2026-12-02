import { cn } from '@/lib/utils';

type P = { className?: string };
const base = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** 12-point burst, filled. */
export function Star({ className }: P) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12;
    const r = i % 2 ? 28 : 48;
    return `${(50 + Math.sin(a) * r).toFixed(2)},${(50 - Math.cos(a) * r).toFixed(2)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('shrink-0', className)}>
      <polygon points={pts} fill="currentColor" />
    </svg>
  );
}

/** Four-point sparkle, filled. */
export function Sparkle({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('shrink-0', className)}>
      <path d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z" fill="currentColor" />
    </svg>
  );
}

export function Squiggle({ className }: P) {
  return (
    <svg viewBox="0 0 200 40" aria-hidden className={cn('shrink-0', className)}>
      <path d="M4 20 Q 24 -2 44 20 T 84 20 T 124 20 T 164 20 T 196 20" strokeWidth="8" {...base} />
    </svg>
  );
}

export function Arrow({ className }: P) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={cn('shrink-0', className)}>
      <path d="M8 24 C 40 8, 92 30, 82 88" strokeWidth="7" {...base} />
      <path d="M58 76 L 82 92 L 100 66" strokeWidth="7" {...base} />
    </svg>
  );
}

export function Spiral({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('shrink-0', className)}>
      <path
        d="M50 50 m0 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -20 0 a18 18 0 1 1 36 0 a26 26 0 1 1 -52 0 a34 34 0 1 1 68 0"
        strokeWidth="5"
        {...base}
      />
    </svg>
  );
}

export function Flower({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('shrink-0', className)}>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="50" cy="22" rx="11" ry="20" fill="currentColor" transform={`rotate(${i * 45} 50 50)`} />
      ))}
    </svg>
  );
}

/** Hand-drawn mark (underline / circle / zigzag) that draws itself when it scrolls into view. */
export function Scribble({
  variant = 'underline',
  className,
}: {
  variant?: 'underline' | 'circle' | 'zigzag';
  className?: string;
}) {
  const d = {
    underline: 'M4 22 C 60 6, 140 30, 196 12',
    zigzag: 'M4 24 L 28 8 L 52 26 L 76 8 L 100 26 L 124 8 L 148 26 L 172 8 L 196 24',
    circle:
      'M104 6 C 40 2, 4 30, 10 60 C 16 92, 120 96, 180 74 C 214 58, 196 14, 120 8 C 90 6, 60 14, 50 22',
  }[variant];
  const view = variant === 'circle' ? '0 0 210 100' : '0 0 200 32';
  return (
    <svg
      viewBox={view}
      preserveAspectRatio="none"
      aria-hidden
      data-scribble
      className={cn('pointer-events-none absolute', className)}
      style={{ overflow: 'visible' }}
    >
      <path d={d} strokeWidth="6" vectorEffect="non-scaling-stroke" {...base} />
    </svg>
  );
}
