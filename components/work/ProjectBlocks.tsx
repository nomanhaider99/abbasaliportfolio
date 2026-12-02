'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';
import type { Block, Img } from '@/content/types';

/** Image that reveals (clip) and parallaxes inside its frame on scroll. */
function Reveal({ img, className, sizes = '100vw' }: { img: Img; className?: string; sizes?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      frame.current,
      { clipPath: 'inset(12% 8% 12% 8%)', opacity: 0.4 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: frame.current, start: 'top 95%', end: 'top 45%', scrub: true },
      },
    );
    gsap.fromTo(
      inner.current,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }, frame);
  // Artwork with known dimensions keeps its own ratio: no cropping, no inner parallax.
  if (img.w && img.h) {
    return (
      <div
        ref={frame}
        className={cn('relative overflow-hidden rounded-2xl', className)}
        style={{ aspectRatio: `${img.w} / ${img.h}` }}
      >
        <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return (
    <div ref={frame} className={cn('relative overflow-hidden border-2 border-ink', className)}>
      <div ref={inner} className="absolute inset-x-0 -top-[7%] h-[114%]">
        <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}

function Fade({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from(ref.current, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
    });
  }, ref);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'full':
      return <Reveal img={b.image} className="aspect-[16/10]" />;
    case 'long':
      return <Reveal img={b.image} className="mx-auto w-full max-w-4xl" sizes="(min-width:1024px) 56rem, 100vw" />;
    case 'two-col':
      return (
        <div className="grid gap-5 md:grid-cols-2 md:gap-8">
          {b.images.map((im, i) => (
            <Reveal key={i} img={im} className="aspect-[4/3]" sizes="(min-width:768px) 50vw, 100vw" />
          ))}
        </div>
      );
    case 'three-col':
      return (
        <div className="grid gap-5 md:grid-cols-3 md:gap-8">
          {b.images.map((im, i) => (
            <Reveal key={i} img={im} className="aspect-[4/5]" sizes="(min-width:768px) 33vw, 100vw" />
          ))}
        </div>
      );
    case 'video':
      return (
        <Fade>
          <video
            src={b.src}
            poster={b.poster}
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full border-2 border-ink object-cover"
          />
        </Fade>
      );
    case 'text':
      return (
        <Fade className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-16">
          {b.heading && <h2 className="display text-big">{b.heading}</h2>}
          <p className={cn('text-lg leading-relaxed md:text-2xl', !b.heading && 'md:col-start-2')}>{b.body}</p>
        </Fade>
      );
    case 'quote':
      return (
        <Fade className="py-8 text-center md:py-20">
          <blockquote className="display mx-auto max-w-5xl text-huge">“{b.quote}”</blockquote>
          <p className="label mt-6">— {b.author}</p>
        </Fade>
      );
    case 'color-palette':
      return (
        <Fade className="grid grid-cols-1 gap-0 border-2 border-ink md:grid-cols-3">
          {b.colors.map((c) => (
            <div
              key={c.hex}
              className="flex aspect-[3/2] items-end p-4 font-mono text-sm uppercase md:aspect-square md:p-6"
              style={{ background: c.hex, color: lum(c.hex) > 0.55 ? '#111' : '#fff' }}
            >
              <div>
                <p className="font-bold">{c.name}</p>
                <p>{c.hex}</p>
              </div>
            </div>
          ))}
        </Fade>
      );
    case 'mockup-on-color':
      return (
        <div
          className="flex items-center justify-center border-2 border-ink p-8 md:p-24"
          style={{ background: b.color }}
        >
          <Reveal img={b.image} className="aspect-[4/5] w-full max-w-md shadow-none" sizes="(min-width:768px) 28rem, 90vw" />
        </div>
      );
  }
}

function lum(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export default function ProjectBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="container-x space-y-12 py-12 md:space-y-28 md:py-24">
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </div>
  );
}
