import { cn } from '@/lib/utils';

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
        inverted ? 'border-cream bg-blueberry text-cream' : 'border-blueberry bg-cream text-blueberry',
        spin && 'animate-spin-slow',
        className,
      )}
      style={spin ? undefined : { transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </div>
  );
}
