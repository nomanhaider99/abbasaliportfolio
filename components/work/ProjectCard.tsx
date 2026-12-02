'use client';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';
import type { Project } from '@/content/types';

type Props = { project: Project; index: number; className?: string; aspect?: string; priority?: boolean };

export default function ProjectCard({ project, index, className, aspect = 'aspect-square', priority }: Props) {
  const root = useRef<HTMLAnchorElement>(null);
  const clip = useRef<HTMLDivElement>(null);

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
      className={cn('group block', className)}
    >
      <div ref={clip} className={cn('relative overflow-hidden rounded-2xl', aspect)}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          priority={priority}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3" data-meta>
        <h3 className="font-mono text-xs font-bold uppercase md:text-sm">
          <span className="opacity-60">({String(index + 1).padStart(2, '0')})</span> {project.title}
        </h3>
        <p className="label text-right opacity-70">
          {project.year} · {project.services[0]}
        </p>
      </div>
    </Link>
  );
}
