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
            <div ref={portrait} className="relative aspect-[4/5] overflow-hidden border-2 border-blueberry [transform-style:preserve-3d]">
              <Image src="/images/portrait.svg" alt="Portrait of Abbas Ali" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -right-3 -top-6 md:-right-8">
              <Badge rotate={12}>Based in {site.location}</Badge>
            </div>
          </div>
          <div className="space-y-8 self-end">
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

      <section className="inverted bg-blueberry py-16 text-cream md:py-32" aria-label="Tools and recognition">
        <div className="container-x grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="display mb-8 text-big">Tools</h2>
            <ul className="flex flex-wrap gap-3">
              {site.about.tools.map((t) => (
                <li key={t} className="rounded-full border-2 border-cream px-5 py-2 font-display text-lg font-bold uppercase md:text-2xl">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display mb-8 text-big">Awards &amp; features</h2>
            <ul className="border-t-2 border-cream/40">
              {site.about.awards.map((a, i) => (
                <li key={a} className="flex items-baseline gap-4 border-b-2 border-cream/40 py-4 font-display text-xl font-bold uppercase md:text-3xl">
                  <span className="label opacity-60">({String(i + 1).padStart(2, '0')})</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-32" aria-labelledby="about-services">
        <h2 id="about-services" className="display mb-10 text-huge">
          Services
        </h2>
        <ul className="border-t-2 border-blueberry">
          {services.map((s, i) => (
            <li key={s.title} className="grid gap-2 border-b-2 border-blueberry py-6 md:grid-cols-[6rem_1fr_1fr] md:py-10">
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
