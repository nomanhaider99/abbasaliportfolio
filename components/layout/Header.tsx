'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import MobileMenu from './MobileMenu';
import { cn } from '@/lib/utils';

/** Slim three-part header: nav left, wordmark centre, CTA right. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 200);
      setScrolled(y > 40);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500',
          scrolled && !open && 'border-b-2 border-blueberry bg-cream/95 backdrop-blur',
          open && 'inverted text-cream',
          hidden && !open && '-translate-y-full',
        )}
      >
        <div className="container-x grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {site.nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname.startsWith(n.href) ? 'page' : undefined}
                className={cn(
                  'font-mono text-xs uppercase underline-offset-8 hover:underline',
                  pathname.startsWith(n.href) && 'underline',
                )}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="justify-self-start font-mono text-xs uppercase md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>

          <Link
            href="/"
            className="display justify-self-center text-xl leading-none md:text-4xl"
            aria-label="Abbas Ali, home"
          >
            abbas ali.
          </Link>

          <Link
            href="/contact"
            className={cn(
              'pill justify-self-end px-4 py-1.5 text-xs md:px-6 md:py-2.5 md:text-sm',
              open
                ? 'border-cream bg-cream text-blueberry'
                : 'bg-blueberry text-cream hover:bg-cream hover:text-blueberry',
            )}
          >
            Let&apos;s Talk
          </Link>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
