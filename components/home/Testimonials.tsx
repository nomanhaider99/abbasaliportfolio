'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';
import { testimonials } from '@/content/testimonials';
import type { Testimonial } from '@/content/types';
import { Star, Sparkle } from '@/components/ui/Doodles';
import Marked from '@/components/ui/ScribbleDraw';

const skins = [
  { card: 'bg-blueberry text-cream', chip: 'bg-cream text-blueberry', star: 'text-cream' },
  { card: 'bg-ink text-cream', chip: 'bg-blueberry text-cream', star: 'text-blueberry' },
  { card: 'border-2 border-ink bg-cream text-ink', chip: 'bg-ink text-cream', star: 'text-blueberry' },
];
const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);

function Card({ t, i }: { t: Testimonial; i: number }) {
  const skin = skins[i % skins.length];
  const tilt = [-2.5, 1.5, -1, 2.5][i % 4];
  return (
    <figure
      className={cn(
        'group/card relative mx-3 flex w-[20rem] shrink-0 flex-col justify-between gap-8 rounded-[2rem] p-7 transition-transform duration-500 ease-out [transform:rotate(var(--r))] hover:z-10 hover:[transform:rotate(0deg)_translateY(-0.75rem)_scale(1.04)] md:w-[26rem] md:p-9',
        skin.card,
      )}
      style={{ '--r': `${tilt}deg` } as React.CSSProperties}
    >
      {/* speech-bubble tail */}
      {skin.card.includes('border') ? (
        <span aria-hidden className="absolute left-9 top-full h-4 w-7 bg-ink [clip-path:polygon(0_0,100%_0,50%_100%)]">
          <span className="absolute inset-x-[3px] -top-[2px] h-[calc(100%-1px)] bg-cream [clip-path:polygon(0_-100%,100%_-100%,100%_0,50%_100%,0_0)]" />
        </span>
      ) : (
        <span aria-hidden className={cn('absolute -bottom-2 left-10 h-5 w-5 rotate-45', skin.card.split(' ')[0])} />
      )}
      <div>
        <div className={cn('mb-5 flex gap-1', skin.star)} aria-label="5 out of 5 stars" role="img">
          {Array.from({ length: 5 }).map((_, k) => (
            <Star key={k} className="h-5 w-5 transition-transform duration-500 group-hover/card:rotate-[72deg]" />
          ))}
        </div>
        <blockquote className="font-display text-xl font-bold leading-snug md:text-2xl">“{t.quote}”</blockquote>
      </div>
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden
          className={cn('flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold', skin.chip)}
        >
          {initials(t.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-display text-base font-extrabold uppercase md:text-lg">{t.name}</span>
          <span className="block truncate font-mono text-xs uppercase opacity-80">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** One looping row. Speeds up with scroll, reverses with scroll direction, pauses on hover. */
function Row({ items, reverse, offset = 0 }: { items: Testimonial[]; reverse?: boolean; offset?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !track.current) return;
    const base = reverse ? -1 : 1;
    tween.current = gsap.fromTo(
      track.current,
      { xPercent: base === 1 ? 0 : -50 },
      { xPercent: base === 1 ? -50 : 0, duration: 55, ease: 'none', repeat: -1 },
    );
    let idle: ReturnType<typeof setTimeout>;
    ScrollTrigger.create({
      onUpdate: (self) => {
        if (root.current?.matches(':hover')) return;
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 4);
        gsap.to(tween.current, { timeScale: self.direction * boost, duration: 0.25, overwrite: true });
        clearTimeout(idle);
        idle = setTimeout(() => gsap.to(tween.current, { timeScale: self.direction, duration: 0.8, overwrite: true }), 120);
      },
    });
    return () => clearTimeout(idle);
  }, root);

  const pause = (to: number) => tween.current && gsap.to(tween.current, { timeScale: to, duration: 0.5, overwrite: true });

  return (
    <div
      ref={root}
      onMouseEnter={() => pause(0)}
      onMouseLeave={() => pause(1)}
      className="flex overflow-hidden py-6"
      style={{ marginLeft: offset }}
    >
      <div ref={track} className="flex will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
            {items.map((t, i) => (
              <Card key={`${copy}-${i}`} t={t} i={i + (reverse ? 1 : 0)} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const top = testimonials.slice(0, half);
  const bottom = testimonials.slice(half);

  return (
    <section className="relative overflow-hidden py-16 md:py-32" aria-labelledby="testimonials">
      <div aria-hidden className="pointer-events-none absolute left-[6%] top-16 hidden text-blueberry md:block">
        <Star className="h-16 w-16 animate-spin-slow" />
      </div>
      <div aria-hidden className="pointer-events-none absolute right-[8%] top-28 hidden text-ink md:block">
        <Sparkle className="h-12 w-12" />
      </div>

      <div className="container-x mb-8 text-center md:mb-14">
        <p className="label mb-4">(Testimonials)</p>
        <h2 id="testimonials" className="display text-[clamp(2.5rem,7vw,8rem)] leading-[0.9]">
          Apparently,
          <br />
          they <Marked variant="circle" markClassName="text-blueberry">like</Marked>
        </h2>
        <p className="mt-6 font-mono text-xs font-bold uppercase md:text-sm">
          <span className="text-blueberry">★★★★★</span> 5.0 average · hover to pause
        </p>
      </div>

      <Row items={top} />
      <Row items={bottom.length ? bottom : top} reverse offset={-120} />
    </section>
  );
}
