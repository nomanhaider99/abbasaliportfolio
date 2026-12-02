'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion } from '@/lib/utils';
import SplitText from '@/components/ui/SplitText';
import type { Project } from '@/content/types';

/** Full-bleed cover. If arriving from a card, the cover expands out of the card's rectangle. */
export default function ProjectHero({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !cover.current) return;
    let rect: { slug: string; top: number; left: number; width: number; height: number } | null = null;
    try {
      rect = JSON.parse(sessionStorage.getItem('coverRect') ?? 'null');
      sessionStorage.removeItem('coverRect');
    } catch {}
    if (!rect || rect.slug !== project.slug) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const r = rect;
    const from = `inset(${r.top}px ${vw - r.left - r.width}px ${Math.max(0, vh - r.top - r.height)}px ${r.left}px)`;
    gsap.fromTo(
      cover.current,
      { clipPath: from },
      { clipPath: 'inset(0px 0px 0px 0px)', duration: 1.1, ease: 'power4.inOut' },
    );
  }, [project.slug]);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.to(img.current, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    });
  }, root);

  const meta = [
    ['Client', project.client],
    ['Year', project.year],
    ['Role', project.role],
    ['Services', project.services.join(', ')],
  ];

  return (
    <header ref={root}>
      <div ref={cover} className="relative h-[85svh] overflow-hidden border-b-2 border-blueberry md:h-[100svh]">
        <div ref={img} className="absolute inset-x-0 -top-[8%] h-[116%]">
          <Image src={project.cover.src} alt={project.cover.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>
      <div className="container-x pb-10 pt-8 md:pb-16 md:pt-12">
        <h1 className="display text-mega">
          <SplitText text={project.title} by="word" onScroll={false} delay={0.5} />
        </h1>
        <dl className="mt-8 grid grid-cols-2 gap-6 border-t-2 border-blueberry pt-6 md:mt-14 md:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="label opacity-60">({k})</dt>
              <dd className="mt-1 font-display text-lg font-bold uppercase md:text-2xl">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
