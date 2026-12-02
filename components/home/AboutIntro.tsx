'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion } from '@/lib/utils';
import { site } from '@/content/site';
import { projects } from '@/content/projects';
import Button from '@/components/ui/Button';
import Marked from '@/components/ui/ScribbleDraw';
import { Star } from '@/components/ui/Doodles';

// Rounded project thumbnails dropped inline between words (after word #n).
const pills = [
  { after: 2, project: 0, rot: -4 },
  { after: 8, project: 3, rot: 3 },
];

/** Centred statement; each word scrubs from blueberry/20 to full blueberry on scroll. */
export default function AboutIntro({ statement = site.about.statement }: { statement?: string }) {
  const root = useRef<HTMLElement>(null);
  const words = statement.split(' ');

  useGSAP(() => {
    const els = gsap.utils.toArray<HTMLElement>('[data-word]');
    if (prefersReducedMotion()) {
      gsap.set(els, { color: '#FC3F1A' });
      return;
    }
    gsap.fromTo(
      els,
      { color: '#0A0A0A' },
      {
        color: '#FC3F1A',
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 55%', scrub: true },
      },
    );
    gsap.to('[data-spin]', { rotation: 360, duration: 12, repeat: -1, ease: 'none' });
  }, root);

  return (
    <section ref={root} className="container-x relative py-28 text-center md:py-56" aria-labelledby="about-intro">
      <div aria-hidden data-spin className="absolute right-[6%] top-16 hidden text-blueberry md:block">
        <Star className="h-16 w-16" />
      </div>
      <h2 id="about-intro" className="label mb-8">
        (About me)
      </h2>
      <p
        className="display mx-auto max-w-5xl text-[clamp(1.6rem,3.6vw,3.75rem)] leading-[1.08]"
        aria-label={statement}
      >
        {words.map((w, i) => {
          const pill = pills.find((p) => p.after === i && projects[p.project]);
          const last = i === words.length - 1;
          return (
            <span key={i} data-word aria-hidden className="inline-block cursor-default pr-[0.25em] transition-transform duration-300 hover:-translate-y-1 hover:!text-blueberry">
              {last ? <Marked variant="circle" markClassName="text-blueberry">{w}</Marked> : w}
              {pill && (
                <span
                  className="mx-[0.25em] inline-block h-[0.8em] w-[1.5em] translate-y-[0.1em] overflow-hidden rounded-full align-baseline"
                  style={{ rotate: `${pill.rot}deg` }}
                >
                  <Image
                    src={projects[pill.project].cover.src}
                    alt=""
                    width={160}
                    height={100}
                    className="h-full w-full object-cover"
                  />
                </span>
              )}
            </span>
          );
        })}
      </p>
      <div className="mt-10 md:mt-14">
        <Button href="/about">More about me →</Button>
      </div>
    </section>
  );
}
