'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion, cn } from '@/lib/utils';
import { services } from '@/content/services';
import Marked from '@/components/ui/ScribbleDraw';
import { Star, Sparkle, Squiggle, Spiral } from '@/components/ui/Doodles';

const tags = [
  ['Logos', 'Identity', 'Guidelines', 'Type'],
  ['Posters', 'Social', 'Packaging', 'Editorial'],
  ['UI / UX', 'Landing pages', 'Portfolios', 'Stores'],
  ['Flows', 'Prototypes', 'UI kits', 'Icons'],
];

// Stacked cards: orange / black / white / orange.
const skins = [
  { card: 'bg-blueberry text-cream', label: '!text-cream', chip: 'border-cream/70 text-cream', deco: 'text-cream' },
  { card: 'bg-ink text-cream', label: '', chip: 'border-cream/40 text-cream', deco: 'text-blueberry' },
  { card: 'border-2 border-ink bg-cream text-ink', label: '', chip: 'border-ink/60 text-ink', deco: 'text-blueberry' },
  { card: 'bg-blueberry text-cream', label: '!text-cream', chip: 'border-cream/70 text-cream', deco: 'text-ink' },
];
const decos = [Star, Sparkle, Spiral, Squiggle];

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const cards = gsap.utils.toArray<HTMLElement>('[data-card]');

    // Previous card shrinks and tucks back as the next one slides over it.
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card.querySelector('[data-inner]'), {
        scale: 0.92,
        yPercent: -3,
        filter: 'brightness(0.75)',
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 20%', scrub: true },
      });
    });

    // Contents rise in, big numbers count up as the card lands.
    cards.forEach((card) => {
      gsap.from(card.querySelectorAll('[data-rise]'), {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 75%', once: true },
      });
      gsap.from(card.querySelectorAll('[data-chip]'), {
        scale: 0,
        rotation: -12,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: card, start: 'top 65%', once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-spin]').forEach((el) => {
      gsap.to(el, { rotation: 360, duration: 16, repeat: -1, ease: 'none' });
    });
    gsap.utils.toArray<HTMLElement>('[data-bob]').forEach((el, i) => {
      gsap.to(el, { y: i % 2 ? -14 : 14, duration: 2.4 + i * 0.3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    });
  }, root);

  return (
    <section ref={root} className="container-x py-20 md:py-36" aria-labelledby="services">
      <div className="mb-12 text-center md:mb-20">
        <p className="label mb-4">(Services)</p>
        <h2 id="services" className="display text-[clamp(2.5rem,7vw,8rem)] leading-[0.9]">
          This is
          <br />
          our <Marked variant="underline" markClassName="text-blueberry">thing</Marked>
        </h2>
      </div>

      <ul className="relative">
        {services.map((s, i) => {
          const skin = skins[i % skins.length];
          const Deco = decos[i % decos.length];
          return (
            <li
              key={s.title}
              data-card
              className="sticky mb-6 md:mb-10"
              style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}
            >
              <div
                data-inner
                className={cn(
                  'group relative grid min-h-[26rem] origin-top overflow-hidden rounded-[2rem] p-6 md:min-h-[32rem] md:grid-cols-[1.4fr_1fr] md:gap-10 md:rounded-[3rem] md:p-14',
                  skin.card,
                )}
              >
                <div className="relative z-10 flex flex-col justify-between gap-8">
                  <div data-rise className="flex items-center gap-4">
                    <span className={cn('label', skin.label)}>({String(i + 1).padStart(2, '0')})</span>
                    <span className="h-0.5 w-16 bg-current opacity-40 transition-all duration-500 group-hover:w-32" />
                  </div>
                  <div>
                    <h3
                      data-rise
                      className="display text-[clamp(2.25rem,6vw,6.5rem)] leading-[0.92]"
                    >
                      <span className="inline-block transition-transform duration-500 group-hover:translate-x-3">
                        {s.title}
                      </span>
                    </h3>
                    <p data-rise className="mt-5 max-w-md text-sm md:text-lg">
                      {s.description}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {tags[i % tags.length].map((t) => (
                      <li key={t} data-chip>
                        <span
                          className={cn(
                            'block rounded-full border-2 px-4 py-1.5 font-mono text-xs font-bold uppercase transition-transform duration-300 hover:-translate-y-1 hover:rotate-3 md:text-sm',
                            skin.chip,
                          )}
                        >
                          {t}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-8 flex items-center justify-center md:mt-0">
                  <div data-bob className="relative aspect-square w-[70%] max-w-xs md:w-full md:max-w-sm">
                    <span
                      aria-hidden
                      className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-current opacity-40 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5"
                    />
                    <span className="absolute inset-0 overflow-hidden rounded-[2rem] border-2 border-ink bg-cream transition-transform duration-700 group-hover:-rotate-2 group-hover:scale-105">
                      {/* Animated GIF illustrating the service */}
                      <Image src={s.image} alt="" fill unoptimized sizes="(min-width: 768px) 24rem, 60vw" className="object-cover" />
                    </span>
                    <div
                      aria-hidden
                      data-spin
                      className={cn('absolute -right-4 -top-4 md:-right-8 md:-top-8', skin.deco)}
                    >
                      <Deco className="h-14 w-14 md:h-24 md:w-24" />
                    </div>
                  </div>
                </div>

                {/* giant ghost numeral */}
                <span
                  aria-hidden
                  className="display pointer-events-none absolute -bottom-10 right-4 select-none text-[16rem] leading-none opacity-[0.08] md:text-[26rem]"
                >
                  {i + 1}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
