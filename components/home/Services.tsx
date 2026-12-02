'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { prefersReducedMotion } from '@/lib/utils';
import { services } from '@/content/services';
import Badge from '@/components/ui/Badge';

// Desktop positions of each service along the winding line (percent of the stage).
const spots = [
  { left: '6%', top: '4%' },
  { left: '56%', top: '27%' },
  { left: '10%', top: '52%' },
  { left: '52%', top: '77%' },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    if (path.current) {
      const len = path.current.getTotalLength();
      gsap.set(path.current, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path.current, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: '[data-stage]', start: 'top 60%', end: 'bottom 70%', scrub: true },
      });
    }
    gsap.utils.toArray<HTMLElement>('[data-service]').forEach((el) => {
      gsap.from(el, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });
  }, root);

  return (
    <section ref={root} className="container-x py-20 md:py-36" aria-labelledby="services">
      <div className="mb-12 text-center md:mb-20">
        <p className="label mb-4">(Services)</p>
        <h2 id="services" className="display text-[clamp(2.5rem,7vw,8rem)] leading-[0.9]">
          This is
          <br />
          our thing
        </h2>
      </div>

      <div data-stage className="relative md:h-[1000px]">
        <svg
          aria-hidden
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          <path
            ref={path}
            d="M 130 70 C 520 20, 980 120, 820 300 S 120 400, 200 560 S 900 640, 800 860 S 500 980, 640 1000"
            fill="none"
            stroke="#FC3F1A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="2 14"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ul className="relative space-y-10 md:absolute md:inset-0 md:space-y-0">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-service
              className="group md:absolute md:w-[40%]"
              style={{ left: spots[i].left, top: spots[i].top }}
            >
              <div className="flex items-center gap-4 rounded-[2rem] bg-cream/90 p-3 md:p-4">
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 md:h-28 md:w-28">
                  <Image src={s.image} alt="" fill sizes="112px" className="object-cover" />
                </span>
                <div>
                  <p className="label opacity-60">({String(i + 1).padStart(2, '0')})</p>
                  <h3 className="display text-[clamp(1.5rem,3.4vw,3.5rem)] leading-[0.95]">{s.title}</h3>
                  <p className="mt-2 max-w-sm text-sm md:text-base">{s.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="absolute right-[6%] top-[2%] hidden md:block">
          <Badge rotate={10} inverted>
            4 ways
            <br />
            to say hi
          </Badge>
        </div>
      </div>
    </section>
  );
}
