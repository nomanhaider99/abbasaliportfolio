'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '@/content/site';

const links = [{ label: 'Home', href: '/' }, ...site.nav, { label: "Let's Talk", href: '/contact' }];

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      window.removeEventListener('keydown', esc);
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="inverted fixed inset-0 z-40 flex flex-col justify-between bg-blueberry px-5 pb-8 pt-28 text-cream md:hidden"
        >
          <nav aria-label="Mobile">
            <ul>
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b-2 border-cream/30">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={onClose}
                      className="display flex items-baseline justify-between py-3 text-6xl leading-none"
                    >
                      {l.label}
                      <span className="label">({String(i + 1).padStart(2, '0')})</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm uppercase">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="underline">
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
