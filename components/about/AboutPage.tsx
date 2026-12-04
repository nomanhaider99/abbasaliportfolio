'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { isTouch, prefersReducedMotion } from '@/lib/utils';
import { site } from '@/content/site';
import { services } from '@/content/services';
import SplitText from '@/components/ui/SplitText';
import Marquee from '@/components/ui/Marquee';
import Badge from '@/components/ui/Badge';

/** Simple tool marks. On hover the card spins the icon and Figma's shapes spread apart. */
function ToolIcon({ name }: { name: string }) {
  if (name === 'Figma') {
    const s = 'fill-current transition-transform duration-500 ease-out';
    return (
      <svg viewBox="0 0 38 57" className="h-full w-full text-cream" aria-hidden>
        <path className={`${s} group-hover/tool:-translate-x-[2px] group-hover/tool:-translate-y-[2px]`} d="M19 0H9.5a9.5 9.5 0 0 0 0 19H19z" />
        <path className={`${s} group-hover/tool:translate-x-[2px] group-hover/tool:-translate-y-[2px]`} d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19z" />
        <path className={`${s} group-hover/tool:-translate-x-[2px]`} d="M19 19H9.5a9.5 9.5 0 0 0 0 19H19z" />
        <circle className={`${s} group-hover/tool:translate-x-[2px]`} cx="28.5" cy="28.5" r="9.5" />
        <path className={`${s} group-hover/tool:-translate-x-[2px] group-hover/tool:translate-y-[2px]`} d="M19 38H9.5a9.5 9.5 0 1 0 9.5 9.5z" />
      </svg>
    );
  }
  const letters = name === 'Illustrator' ? 'Ai' : 'Ps';
  return (
    <svg viewBox="0 0 48 48" className="h-full w-full text-cream" aria-hidden>
      <rect x="3" y="3" width="42" height="42" rx="9" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <text x="24" y="32" textAnchor="middle" fontSize="22" fontWeight="800" fill="currentColor" style={{ fontFamily: 'var(--font-display), Inter Tight, sans-serif' }}>
        {letters}
      </text>
    </svg>
  );
}
/** Tool pill: floats idly, leans toward the pointer, floods orange from wherever the pointer enters, pops on click. */
function ToolPill({ name, index }: { name: string; index: number }) {
  const item = useRef<HTMLLIElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const icon = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.to(item.current, {
      y: index % 2 ? 8 : -8,
      duration: 2.4 + index * 0.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    });
  }, item);

  const move = (e: React.PointerEvent) => {
    const el = pill.current;
    if (!el || e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
    gsap.to(el, { x: dx * 0.18, y: dy * 0.3, rotate: dx * 0.03, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
  };
  const enter = (e: React.PointerEvent) => {
    const el = pill.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const leave = () => {
    if (pill.current) gsap.to(pill.current, { x: 0, y: 0, rotate: 0, duration: 1, ease: 'elastic.out(1,0.4)', overwrite: 'auto' });
  };
  const pop = () => {
    if (prefersReducedMotion() || !icon.current) return;
    gsap.fromTo(icon.current, { scale: 0.6 }, { scale: 1.25, duration: 0.7, ease: 'elastic.out(1,0.35)', overwrite: 'auto' });
    gsap.fromTo(pill.current, { scale: 0.94 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.4)' });
  };

  return (
    <li ref={item}>
      <div
        ref={pill}
        onPointerEnter={enter}
        onPointerMove={move}
        onPointerLeave={leave}
        onClick={pop}
        className="group/tool relative cursor-pointer select-none overflow-hidden rounded-full border-2 border-cream transition-colors duration-300 hover:border-blueberry"
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-[inherit] bg-blueberry transition-[clip-path] duration-700 ease-[cubic-bezier(.22,1,.36,1)] [clip-path:circle(0px_at_var(--mx,50%)_var(--my,50%))] group-hover/tool:[clip-path:circle(160%_at_var(--mx,50%)_var(--my,50%))]"
        />
        <span className="relative z-10 flex items-center gap-4 py-3 pl-4 pr-7 md:gap-5 md:py-4 md:pl-5 md:pr-10">
          <span
            ref={icon}
            className="flex h-12 w-12 shrink-0 items-center justify-center transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/tool:rotate-[360deg] group-hover/tool:scale-110 md:h-16 md:w-16"
          >
            <ToolIcon name={name} />
          </span>
          <span className="font-display text-xl font-bold uppercase md:text-3xl">{name}</span>
        </span>
      </div>
    </li>
  );
}
export default function AboutPage() {
  const portrait = useRef<HTMLDivElement>(null);
  const timeline = useRef<HTMLOListElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.utils.toArray<HTMLElement>('[data-tl]').forEach((el) => {
      gsap.from(el, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });
    gsap.from('[data-line]', {
      scaleY: 0,
      transformOrigin: 'top',
      ease: 'none',
      scrollTrigger: { trigger: timeline.current, start: 'top 70%', end: 'bottom 70%', scrub: true },
    });
  }, timeline);

  const tilt = (e: React.MouseEvent) => {
    if (isTouch() || prefersReducedMotion() || !portrait.current) return;
    const r = portrait.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(portrait.current, { rotateY: x * 12, rotateX: -y * 12, duration: 0.6, ease: 'power3.out' });
  };
  const untilt = () => gsap.to(portrait.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out' });

  return (
    <>
      <section className="container-x pb-16 pt-32 md:pb-28 md:pt-44">
        <h1 className="display text-mega">
          <span className="block">
            <SplitText text="ABOUT" waitForPreloader onScroll={false} />
          </span>
          <span className="block">
            <SplitText text="ME." waitForPreloader onScroll={false} delay={0.2} />
          </span>
        </h1>

        <div className="mt-12 grid gap-10 md:mt-24 md:grid-cols-2 md:gap-16">
          <div className="relative [perspective:1000px]" onMouseMove={tilt} onMouseLeave={untilt}>
            <div ref={portrait} className="relative aspect-[4/5] overflow-hidden border-2 border-ink [transform-style:preserve-3d]">
              <Image src="/images/portrait.jpg" alt="Portrait of Abbas Ali" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover object-top" />
            </div>
            <div className="absolute -right-3 -top-6 md:-right-8">
              <Badge rotate={12}>Based in {site.location}</Badge>
            </div>
          </div>
          <div className="space-y-8 self-start">
            <p className="display text-big md:text-[clamp(1.75rem,3vw,3.25rem)]">{site.about.statement}</p>
            {site.about.bio.map((p) => (
              <p key={p} className="max-w-xl text-lg md:text-xl">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={site.about.clients.map((c) => c.toUpperCase())} />

      <section className="container-x py-16 md:py-32" aria-labelledby="exp">
        <h2 id="exp" className="display mb-10 text-huge md:mb-20">
          Experience
        </h2>
        <ol ref={timeline} className="relative ml-2 border-l-0 md:ml-0 md:pl-[30%]">
          <span data-line aria-hidden className="absolute bottom-0 left-2 top-0 w-0.5 bg-blueberry md:left-[28%]" />
          {site.about.timeline.map((t) => (
            <li key={t.year} data-tl className="relative pb-12 pl-8 md:pb-20 md:pl-16">
              <span aria-hidden className="absolute left-0 top-2 h-4 w-4 -translate-x-[7px] rounded-full bg-blueberry md:-left-[2px]" />
              <p className="label md:absolute md:-left-[28%] md:top-1">{t.year}</p>
              <h3 className="display text-big">{t.title}</h3>
              <p className="mt-2 max-w-lg text-lg">{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="inverted bg-ink py-16 text-cream md:py-32" aria-labelledby="tools">
        <div className="container-x text-center">
          <h2 id="tools" className="display mb-8 text-big md:mb-12">
            Tools
          </h2>
          <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
            {site.about.tools.map((name, i) => (
              <ToolPill key={name} name={name} index={i} />
            ))}
          </ul>
        </div>      </section>
      <section className="container-x py-16 md:py-32" aria-labelledby="about-services">
        <h2 id="about-services" className="display mb-10 text-huge">
          Services
        </h2>
        <ul className="border-t-2 border-ink">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-2 border-b-2 border-ink py-6 md:grid-cols-[6rem_1fr_1fr] md:py-10">
              <span className="label">({String(i + 1).padStart(2, '0')})</span>
              <h3 className="display text-big">{s.title}</h3>
              <p className="text-lg">{s.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
