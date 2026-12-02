'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion } from '@/lib/utils';
import type { Project } from '@/content/types';

/** Project facts on the left, the case-study copy and skill chips on the right. */
export default function ProjectInfo({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null);
  const story = project.story ?? [{ heading: 'Overview', paragraphs: [project.intro] }];
  const tags = project.tags ?? project.services;
  const facts = [
    ['Project name', project.title],
    ...(project.category ? [['Category', project.category]] : []),
    ['Project year', project.year],
    ['Client', project.client],
    ['Role', project.role],
  ];

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from('[data-rise]', {
      y: 40,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
    });
  }, root);

  return (
    <section ref={root} className="container-x grid gap-10 py-12 md:grid-cols-[1fr_2fr] md:gap-16 md:py-24" aria-label="Project details">
      <dl className="space-y-5 md:sticky md:top-28 md:self-start">
        {facts.map(([k, v]) => (
          <div key={k} data-rise>
            <dt className="label">({k})</dt>
            <dd className="mt-1 font-display text-lg font-bold uppercase leading-tight md:text-2xl">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="max-w-4xl">
        {story.map((s) => (
          <div key={s.heading} className="mb-10 last:mb-0 md:mb-14">
            <h2 data-rise className="display text-[clamp(1.75rem,3vw,3rem)] leading-none">
              {s.heading}
            </h2>
            {s.paragraphs.map((p) => (
              <p key={p} data-rise className="mt-5 text-base leading-relaxed md:text-xl">
                {p}
              </p>
            ))}
          </div>
        ))}
        <ul className="flex flex-wrap gap-2 md:gap-3">
          {tags.map((t) => (
            <li key={t} data-rise>
              <span className="block cursor-default rounded-full border-2 border-ink px-4 py-1.5 font-display text-sm font-bold transition-colors duration-300 hover:border-blueberry hover:bg-blueberry hover:text-cream md:px-5 md:py-2 md:text-base">
                {t}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
