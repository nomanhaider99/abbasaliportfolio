'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';
import type { Project } from '@/content/types';

type Props = { project: Project; index: number; className?: string; aspect?: string; priority?: boolean };

/** A second image from the project, revealed after the colour wave. */
function altImage(project: Project): { src: string; alt: string } {
  for (const b of project.blocks) {
    const list =
      b.type === 'full' || b.type === 'long' || b.type === 'mockup-on-color'
        ? [b.image]
        : b.type === 'two-col' || b.type === 'three-col'
          ? b.images
          : [];
    // skip the card image itself and very wide banners (they crop badly)
    const hit = list.find((im) => im.src !== (project.card ?? project.cover.src) && !(im.w && im.h && im.w / im.h > 2.2));
    if (hit) return hit;
  }
  return project.cover;
}

export default function ProjectCard({ project, className, aspect = 'aspect-square', priority }: Props) {
  const root = useRef<HTMLAnchorElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const flood = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  // flood = colour wave (circle centred where the pointer entered/left), lens = second image (circle at the pointer)
  const s = useRef({ fx: 0, fy: 0, fr: 0, lx: 0, ly: 0, lr: 0, w: 0, h: 0 });
  const tl = useRef<gsap.core.Timeline | null>(null);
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

  const drawFlood = () => {
    const { fx, fy, fr } = s.current;
    if (flood.current) flood.current.style.clipPath = `circle(${fr}px at ${fx}px ${fy}px)`;
  };
  const drawLens = () => {
    const { lx, ly, lr } = s.current;
    if (lens.current) lens.current.style.clipPath = `circle(${lr}px at ${lx}px ${ly}px)`;
  };
  const local = (e: React.PointerEvent) => {
    const r = clip.current!.getBoundingClientRect();
    const x = Math.min(r.width, Math.max(0, e.clientX - r.left));
    const y = Math.min(r.height, Math.max(0, e.clientY - r.top));
    return { x, y, w: r.width, h: r.height };
  };

  // In: an orange wave swells from the point the pointer entered and floods the card, then the second image opens up
  // from the pointer through it. Out: the image closes up, then the wave drains back out toward the exit point.
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const p = local(e);
    const st = s.current;
    const cover = Math.hypot(p.w, p.h);
    st.w = p.w;
    st.h = p.h;
    tl.current?.kill();
    if (st.fr < 1) {
      st.fx = p.x;
      st.fy = p.y;
    }
    st.lx = p.x;
    st.ly = p.y;
    const t = gsap.timeline();
    t.to(st, { fr: cover, duration: 0.8, ease: 'power2.inOut', onUpdate: drawFlood });
    t.to(st, { lr: cover, duration: 1.1, ease: 'power3.out', onUpdate: drawLens }, '>-0.1');
    tl.current = t;
  };
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const p = local(e);
    gsap.to(s.current, { lx: p.x, ly: p.y, duration: 0.7, ease: 'power3.out', overwrite: 'auto', onUpdate: drawLens });
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const p = local(e);
    const st = s.current;
    tl.current?.kill();
    const t = gsap.timeline();
    t.to(st, { lr: 0, duration: 0.7, ease: 'power2.in', onUpdate: drawLens });
    t.add(() => {
      // once the wave covers the whole card it can drain toward wherever the pointer left
      if (st.fr >= Math.hypot(st.w, st.h) * 0.98) {
        st.fx = p.x;
        st.fy = p.y;
      }
    });
    t.to(st, { fr: 0, duration: 0.9, ease: 'power2.inOut', onUpdate: drawFlood });
    tl.current = t;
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
          className="object-cover"
        />
        <div ref={flood} aria-hidden className="pointer-events-none absolute inset-0 bg-blueberry" style={{ clipPath: 'circle(0px at 50% 50%)' }}>
          <div ref={lens} className="absolute inset-0" style={{ clipPath: 'circle(0px at 50% 50%)' }}>
            <Image src={alt.src} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
          </div>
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
