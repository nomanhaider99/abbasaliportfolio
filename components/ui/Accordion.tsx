'use client';
import { useState, useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type Item = { q: string; a: string };

export default function Accordion({
  items,
  className,
  compact,
}: {
  items: Item[];
  className?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className={cn('border-t-2 border-blueberry', className)}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="border-b-2 border-blueberry">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                id={`${id}-b${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  'flex w-full items-center justify-between gap-6 py-5 text-left font-display font-extrabold uppercase',
                  compact ? 'text-base md:py-5 md:text-xl' : 'text-xl md:py-8 md:text-4xl',
                )}
              >
                <span className="flex items-baseline gap-4">
                  <span className="label opacity-60">({String(i + 1).padStart(2, '0')})</span>
                  {it.q}
                </span>
                <motion.span
                  aria-hidden
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    'flex shrink-0 items-center justify-center rounded-full border-2 border-blueberry leading-none',
                    compact ? 'h-9 w-9 text-xl' : 'h-10 w-10 text-2xl md:h-14 md:w-14 md:text-4xl',
                  )}
                >
                  +
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-p${i}`}
                  role="region"
                  aria-labelledby={`${id}-b${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-6 text-base md:pb-10 md:text-xl">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
