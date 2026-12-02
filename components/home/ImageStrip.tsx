'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion } from '@/lib/utils';
import { projects } from '@/content/projects';

const ratios = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-square', 'aspect-[3/4]'];

/** Full-bleed collage row of work that slides sideways as you scroll past. */
export default function ImageStrip() {
  const root = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      row.current,
      { xPercent: 4 },
      {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }, root);

  return (
    <div ref={root} aria-hidden className="overflow-hidden py-6 md:py-10">
      <div ref={row} className="flex w-[130%] items-end gap-3 md:gap-5">
        {projects.map((p, i) => (
          <div key={p.slug} className={`relative w-1/6 shrink-0 overflow-hidden rounded-2xl ${ratios[i]}`}>
            <Image src={p.cover.src} alt="" fill sizes="25vw" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
