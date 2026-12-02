'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { isTouch, prefersReducedMotion } from '@/lib/utils';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import SplitText from '@/components/ui/SplitText';
import Badge from '@/components/ui/Badge';

// Floating "characters": project thumbnails that drift and react to the mouse.
const floaters = [
  { i: 0, cls: 'left-[3%] top-[44%] w-[30vw] md:left-[9%] md:top-[28%] md:w-[13vw]', depth: 40, rot: -8 },
  { i: 1, cls: 'right-[3%] top-[48%] w-[30vw] md:right-[8%] md:top-[26%] md:w-[14vw]', depth: -60, rot: 7 },
  { i: 2, cls: 'left-[16%] bottom-[34%] hidden w-[12vw] md:block', depth: -30, rot: 5 },
  { i: 3, cls: 'right-[18%] bottom-[34%] hidden w-[12vw] md:block', depth: 50, rot: -5 },
];
const banner = ['GOOD LOOKS INCLUDED', "LET'S MAKE IT MAKE SENSE"];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
      gsap.to(el, {
        y: i % 2 ? -16 : 16,
        rotation: `+=${i % 2 ? 3 : -3}`,
        duration: 3 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });
    if (isTouch()) return;
    const move = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      gsap.utils.toArray<HTMLElement>('[data-depth]').forEach((el) => {
        const d = Number(el.dataset.depth);
        gsap.to(el, { x: nx * d, y: ny * d, duration: 1, ease: 'power3.out' });
      });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, root);

  return (
    <section ref={root} className="grain relative min-h-[100svh] overflow-hidden pt-24 md:pt-32">
      <div className="relative mx-auto flex min-h-[calc(100svh-8rem)] max-w-[1920px] flex-col items-center justify-start pb-48 md:pb-64">
        {floaters.map((f) => (
          <div key={f.i} data-depth={f.depth} className={`absolute z-[1] ${f.cls}`}>
            <div data-float style={{ rotate: `${f.rot}deg` }} className="overflow-hidden rounded-2xl shadow-[6px_6px_0_#FC3F1A]">
              <Image
                src={projects[f.i].cover.src}
                alt=""
                width={640}
                height={480}
                priority
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        ))}

        <h1 className="display relative z-[5] mt-6 text-center text-[clamp(3rem,10vw,11rem)] leading-[0.82] md:mt-10">
          <span className="block">
            <SplitText text="LOOKING" waitForPreloader onScroll={false} delay={0.1} />
          </span>
          <span className="relative block">
            <SplitText text="SUSPICIOUSLY" waitForPreloader onScroll={false} delay={0.3} />
            <span className="pointer-events-none absolute -right-2 top-0 z-10 hidden md:block">
              <Badge rotate={12} inverted>
                Available
                <br />
                for work
              </Badge>
            </span>
          </span>
          <span className="relative block">
            <SplitText text="GOOD" waitForPreloader onScroll={false} delay={0.5} />
            <span className="pointer-events-none absolute -left-4 bottom-0 z-10 hidden md:block">
              <Badge rotate={-10}>
                Since
                <br />
                {site.since}
              </Badge>
            </span>
          </span>
        </h1>
        <p className="label relative z-[5] mt-8 max-w-xs px-5 text-center md:mt-10">
          Logos · Branding · Graphics · Web · Apps
        </p>
      </div>

      {/* Tilted banner crossing the bottom of the hero */}
      <div aria-hidden className="absolute inset-x-[-5%] bottom-6 z-10 -rotate-3 md:bottom-16">
        <div className="inverted flex overflow-hidden whitespace-nowrap bg-blueberry py-3 text-cream md:py-5">
          <div className="flex animate-marquee font-display text-2xl font-extrabold uppercase md:text-5xl">
            {Array.from({ length: 8 }).map((_, k) => (
              <span key={k} className="flex shrink-0 items-center">
                {banner.map((b) => (
                  <span key={b} className="flex items-center">
                    <span className="px-4 md:px-8">{b}</span>
                    <span>•</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only">Good looks included. Let&apos;s make it make sense.</p>
    </section>
  );
}
