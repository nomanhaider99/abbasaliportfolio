'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import MobileMenu from './MobileMenu';
import Button from '@/components/ui/Button';

// Vertical zig-zag (up, down, up, down...) travelling left to right across the pill.
const ZIGZAG = Array.from({ length: 16 }, (_, i) => `${i === 0 ? 'M' : 'L'} ${-6 + i * 7.5} ${i % 2 ? 44 : -4}`).join(' ');
import { cn } from '@/lib/utils';

const DARK_HERO = [
  'lunda-padel-branding-sports-ui-ux',
  'xenora-fintech-branding-ui-ux-design',
  'fitco-fitness-branding-visual-identity',
  'freshmart-grocery-branding-ecommerce-design',
  'vesper-hospitality-branding-saas-ui-ux',
];

/** Slim three-part header: nav left, wordmark centre, CTA right. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  // Pages with a dark full-bleed hero get white header text until the bar turns solid.
  const light = DARK_HERO.some((s) => pathname.endsWith(s)) && !scrolled && !open;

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
          scrolled && !open && 'border-b-2 border-ink bg-cream/95 backdrop-blur',
          open && 'inverted text-cream',
          light && 'text-cream',
          hidden && !open && '-translate-y-full',
        )}
      >
        <div className="container-x grid h-16 grid-cols-[auto_1fr_auto] items-center md:h-20 md:grid-cols-[1fr_auto_1fr]">
          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            {site.nav.map((n) => {
              const current = pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={current ? 'page' : undefined}
                  className={cn(
                    'group/nav relative inline-flex items-center overflow-hidden rounded-full px-5 py-2 font-display text-sm font-bold transition-colors duration-500 hover:text-cream hover:delay-[900ms]',
                    light ? 'bg-cream/15' : 'bg-ink/[0.06]',
                    current && 'ring-2 ring-blueberry',
                  )}
                >
                  {/* Pencil-style up-and-down zig-zag, drawn slowly left to right until the pill is filled */}
                  <svg
                    aria-hidden
                    viewBox="0 0 100 40"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <path
                      d={ZIGZAG}
                      pathLength={1}
                      fill="none"
                      stroke="#FC3F1A"
                      strokeWidth="15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                      strokeDasharray={1}
                      className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-500 ease-in-out group-hover/nav:duration-[1500ms] group-hover/nav:[stroke-dashoffset:0]"
                    />
                  </svg>
                  <span className="relative">{n.label}</span>
                </Link>
              );
            })}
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
            className="display justify-self-center whitespace-nowrap text-lg leading-none min-[400px]:text-xl md:text-4xl"
            aria-label="Abbas Ali, home"
          >
            abbas ali.
          </Link>

          <Button
            href="/contact"
            variant={open ? 'invert-solid' : 'solid'}
            arrow="up-right"
            className="justify-self-end whitespace-nowrap px-3 py-1.5 text-xs min-[400px]:px-4 md:px-6 md:py-2.5 md:text-sm"
          >
            Let&apos;s Talk
          </Button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
