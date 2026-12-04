'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/utils';
import { site } from '@/content/site';
import Button from '@/components/ui/Button';

function LocalTime() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: site.timeZone,
          timeZoneName: 'short',
        }).format(new Date()),
      );
    f();
    const id = setInterval(f, 30000);
    return () => clearInterval(id);
  }, []);
  return <span>{t || '--:--'}</span>;
}

export default function Footer() {
  const wrap = useRef<HTMLElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !wrap.current || !mark.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        mark.current,
        { yPercent: 45 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: wrap.current, start: 'top 85%', end: 'bottom bottom', scrub: true },
        },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  const toTop = () =>
    window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0 });

  return (
    <footer ref={wrap} className="inverted overflow-hidden border-t-2 border-cream/20 bg-ink text-cream">
      <div className="container-x grid grid-cols-2 gap-10 py-12 md:grid-cols-4 md:py-20 [&>*]:min-w-0">
        <div className="col-span-2">
          <p className="display mb-6 text-[clamp(1.75rem,3.5vw,3.5rem)] leading-none">
            Okay, that&apos;s enough website.
          </p>
          <p className="label mb-3 opacity-60">(Say hello)</p>
          <a href={`mailto:${site.email}`} className="display break-words text-[1.15rem] underline-offset-8 hover:underline min-[480px]:text-2xl md:text-[clamp(1.25rem,2.15vw,3rem)]">
            {site.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="label mb-3 opacity-60">(Pages)</p>
          <ul className="space-y-1 font-display text-xl font-bold uppercase">
            {[{ label: 'Home', href: '/' }, ...site.nav, { label: "Let's Talk", href: '/contact' }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="label mb-3 opacity-60">(Socials)</p>
          <ul className="space-y-1 font-display text-xl font-bold uppercase">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div ref={mark} aria-hidden className="display select-none whitespace-nowrap pt-[4vw] text-center text-blueberry text-[18.5vw] leading-[0.8] tracking-tighter">
        {site.wordmark.split('').map((c, i) => (
          <span
            key={i}
            className="inline-block whitespace-pre transition-transform duration-300 ease-out hover:-translate-y-[6vw] hover:rotate-6"
            style={{ pointerEvents: 'auto' }}
          >
            {c}
          </span>
        ))}
      </div>

      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t-2 border-cream/30 py-5 font-mono text-xs uppercase md:text-sm">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>
          {site.location} · <LocalTime />
        </span>
        <Button variant="invert" onClick={toTop} className="px-4 py-2 text-sm md:px-5 md:py-2 md:text-sm">
          Back to top ↑
        </Button>
      </div>
    </footer>
  );
}
