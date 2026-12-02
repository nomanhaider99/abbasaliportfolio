import { cn } from '@/lib/utils';

/**
 * Bumpy edge that sits directly above a blueberry section so it appears to bubble up out of the page.
 * Place as the first child of the (relative) section or as a sibling right before it.
 */
export default function Scallop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('h-4 w-full md:h-6', className)}
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 100%, var(--ink) 0 68%, transparent 70%)',
        backgroundSize: '2.5rem 100%',
        backgroundRepeat: 'repeat-x',
      }}
    />
  );
}
