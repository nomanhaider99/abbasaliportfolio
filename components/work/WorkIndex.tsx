'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { isTouch, prefersReducedMotion, cn } from '@/lib/utils';
import { projects } from '@/content/projects';
import ProjectCard from './ProjectCard';

export default function WorkIndex() {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [hover, setHover] = useState<number | null>(null);
  const prev = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (isTouch() || prefersReducedMotion() || !prev.current || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    gsap.to(prev.current, { x: e.clientX - r.left + 40, y: e.clientY - r.top - 130, duration: 0.5, ease: 'power3.out' });
  };

  return (
    <section className="container-x pb-24 pt-32 md:pb-40 md:pt-44">
      <div className="mb-10 flex items-end justify-between gap-4 md:mb-16">
        <h1 className="display text-mega">
          Work <sup className="label align-super">({String(projects.length).padStart(2, '0')})</sup>
        </h1>
        <div role="group" aria-label="View" className="flex rounded-full border-2 border-blueberry p-1">
          {(['grid', 'list'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={cn(
                'rounded-full px-4 py-2 font-mono text-xs uppercase transition-colors md:px-6 md:text-sm',
                view === v ? 'bg-blueberry text-cream' : 'hover:bg-blueberry/10',
              )}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid gap-8 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} aspect={i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-square'} />
          ))}
        </div>
      ) : (
        <div ref={wrap} onMouseMove={onMove} className="relative" onMouseLeave={() => setHover(null)}>
          <ul className="border-t-2 border-blueberry">
            {projects.map((p, i) => (
              <li key={p.slug} className="border-b-2 border-blueberry">
                <Link
                  href={`/work/${p.slug}`}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  data-cursor="view"
                  className="flex items-baseline justify-between gap-4 py-5 transition-all hover:pl-4 hover:opacity-100 md:py-8 md:hover:pl-8"
                >
                  <span className="flex items-baseline gap-4 md:gap-8">
                    <span className="label">({String(i + 1).padStart(2, '0')})</span>
                    <span className="display text-big md:text-[clamp(2rem,5.5vw,6rem)]">{p.title}</span>
                  </span>
                  <span className="label hidden text-right md:block">{p.services.join(' / ')}</span>
                  <span className="label">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div
            ref={prev}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 hidden h-56 w-80 overflow-hidden border-2 border-blueberry transition-opacity duration-200 md:block"
            style={{ opacity: hover === null ? 0 : 1 }}
          >
            {projects.map((p, i) => (
              <Image
                key={p.slug}
                src={p.cover.src}
                alt=""
                fill
                sizes="320px"
                className="object-cover transition-opacity duration-200"
                style={{ opacity: hover === i ? 1 : 0 }}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
