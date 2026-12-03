'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';
import type { Project } from '@/content/types';

type Props = { project: Project; index: number; className?: string; aspect?: string; priority?: boolean };

/** A second image from the project, revealed through the cursor "lens". */
function altImage(project: Project): { src: string; alt: string } {
  for (const b of project.blocks) {
    const list =
      b.type === 'full' || b.type === 'long' || b.type === 'mockup-on-color'
        ? [b.image]
        : b.type === 'two-col' || b.type === 'three-col'
          ? b.images
          : [];
    // skip the cover itself and very wide banners (they crop badly inside the round lens)
    const hit = list.find((im) => im.src !== (project.card ?? project.cover.src) &&!(im.w && im.h && im.w / im.h > 2.2));
    if (hit) return hit;
  }
  return project.cover;
}

export default function ProjectCard({ project, className, aspect = 'aspect-square', priority }: Props) {
  const root = useRef<HTMLAnchorElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, r: 0 });
  const alt = altImage(project);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      clip.current,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.2,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: root.current, start: 'top 90%', once: true },
      },
    );
    gsap.from(root.current!.querySelectorAll('[data-meta]'), {
      y: 20,
      opacity: 0,
      duration: 0.8,
      delay: 0.3,
      ease: 'power3.out',
      scrollTrigger: { trigger: root.current, start: 'top 90%', once: true },
    });
  }, root);

  const draw = () => {
    const { x, y, r } = pos.current;
    if (lens.current) lens.current.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
  };
  const local = (e: React.PointerEvent) => {
    const r = clip.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width };
  };
  // Cursor lens: a circle of the project's second image spreads out from the pointer and follows it.
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const p = local(e);
    pos.current.x = p.x;
    pos.current.y = p.y;
    gsap.to(pos.current, { r: Math.max(110, p.w * 0.3), duration: 0.7, ease: 'power3.out', onUpdate: draw });
  };
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const p = local(e);
    gsap.to(pos.current, { x: p.x, y: p.y, duration: 0.35, ease: 'power3.out', overwrite: 'auto', onUpdate: draw });
  };
  const leave = () => {
    gsap.to(pos.current, { r: 0, duration: 0.45, ease: 'power3.in', onUpdate: draw });
  };

  const remember = () => {
    const r = clip.current?.getBoundingClientRect();
    if (r)
      try {
        sessionStorage.setItem(
          'coverRect',
          JSON.stringify({ slug: project.slug, top: r.top, left: r.left, width: r.width, height: r.height }),
        );
      } catch {}
  };

  return (
    <Link
      ref={root}
      href={`/work/${project.slug}`}
      data-cursor="view"
      data-shared="cover"
      onClick={remember}
      className={cn('group relative block', className)}
    >
      <div
        ref={clip}
        onPointerEnter={enter}
        onPointerMove={move}
        onPointerLeave={leave}
        className={cn('relative overflow-hidden rounded-2xl', aspect)}
      >
        <Image
          src={project.card ?? project.cover.src}
          alt={project.cover.alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div ref={lens} aria-hidden className="pointer-events-none absolute inset-0" style={{ clipPath: 'circle(0px at 50% 50%)' }}>
          <Image src={alt.src} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3 md:mt-4" data-meta>
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full md:h-12 md:w-12">
          <Image src={project.icon ?? project.cover.src} alt="" fill sizes="48px" className="object-cover" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-extrabold uppercase leading-tight md:text-xl">
            {project.title}
          </h3>
          <p className="label line-clamp-2 leading-tight">{project.category ?? project.services.slice(0, 2).join(' & ')}</p>
        </div>
        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blueberry text-lg leading-none text-cream transition-transform duration-300 group-hover:rotate-45 md:h-10 md:w-10"
        >
          ↗
        </span>
      </div>
    </Link>
  );
}
