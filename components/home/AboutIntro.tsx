'use client';
import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion } from '@/lib/utils';
import { site } from '@/content/site';
import Button from '@/components/ui/Button';

/** Centred statement; each word scrubs from blueberry/20 to full blueberry on scroll. */
export default function AboutIntro({ statement = site.about.statement }: { statement?: string }) {
  const root = useRef<HTMLElement>(null);
  const words = statement.split(' ');

  useGSAP(() => {
    const els = gsap.utils.toArray<HTMLElement>('[data-word]');
    if (prefersReducedMotion()) {
      gsap.set(els, { opacity: 1 });
      return;
    }
    gsap.fromTo(
      els,
      { opacity: 0.2 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 55%', scrub: true },
      },
    );
  }, root);

  return (
    <section ref={root} className="container-x py-28 text-center md:py-56" aria-labelledby="about-intro">
      <h2 id="about-intro" className="label mb-8">
        (About me)
      </h2>
      <p
        className="display mx-auto max-w-5xl text-[clamp(1.6rem,3.6vw,3.75rem)] leading-[1.08]"
        aria-label={statement}
      >
        {words.map((w, i) => (
          <span key={i} data-word aria-hidden className="inline-block pr-[0.25em]">
            {w}
          </span>
        ))}
      </p>
      <div className="mt-10 md:mt-14">
        <Button href="/about">More about me →</Button>
      </div>
    </section>
  );
}
