import { cn } from '@/lib/utils';

type Props = {
  items: string[];
  className?: string;
  inverted?: boolean;
  reverse?: boolean;
  separator?: string;
};

/** Infinite CSS marquee (transform-only, pauses for reduced motion via global CSS). */
export default function Marquee({ items, className, inverted, reverse, separator = '✦' }: Props) {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-5 md:px-8">{t}</span>
          <span className={cn('px-1', !inverted && 'text-blueberry')}>{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={cn(
        'flex overflow-hidden whitespace-nowrap border-y-2 py-3 font-display text-2xl font-extrabold uppercase md:py-5 md:text-5xl',
        inverted ? 'inverted border-cream bg-blueberry text-cream' : 'border-ink',
        className,
      )}
    >
      <div
        className="flex animate-marquee"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {row()}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  );
}
