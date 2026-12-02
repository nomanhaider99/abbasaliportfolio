import { useId } from 'react';
import { cn } from '@/lib/utils';
import { Star } from './Doodles';

type Props = {
  children: React.ReactNode;
  className?: string;
  inverted?: boolean;
  rotate?: number;
  spin?: boolean;
};

/** Sticker-style rotated badge. */
export default function Badge({ children, className, inverted, rotate = -8, spin }: Props) {
  return (
    <div
      className={cn(
        'flex h-24 w-24 items-center justify-center rounded-full border-2 p-2 text-center font-display text-[0.65rem] font-extrabold uppercase leading-tight md:h-32 md:w-32 md:text-sm',
        inverted ? 'border-cream bg-blueberry text-cream' : 'border-ink bg-cream text-ink',
        spin && 'animate-spin-slow',
        className,
      )}
      style={spin ? undefined : { transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </div>
  );
}

/** Circular text that rotates around a star: "AVAILABLE FOR WORK • AVAILABLE FOR WORK •". */
export function RingBadge({
  text,
  inverted,
  className,
}: {
  text: string;
  inverted?: boolean;
  className?: string;
}) {
  const id = `ring-${useId().replace(/:/g, '')}`;
  return (
    <div
      role="img"
      aria-label={text}
      className={cn(
        'relative flex h-28 w-28 items-center justify-center rounded-full md:h-40 md:w-40',
        inverted ? 'bg-blueberry text-cream' : 'bg-cream text-ink ring-2 ring-ink',
        className,
      )}
    >
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 animate-spin-slow">
        <defs>
          <path id={id} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <text fill="currentColor" className="font-display" style={{ fontSize: 21, fontWeight: 800, letterSpacing: 2.4 }}>
          <textPath href={`#${id}`} startOffset="0">
            {`${text} • ${text} • `.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <Star className="h-8 w-8 md:h-11 md:w-11" />
    </div>
  );
}
