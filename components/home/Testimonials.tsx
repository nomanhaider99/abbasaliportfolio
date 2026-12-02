'use client';
import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '@/content/testimonials';

/** One big rounded blueberry card; swipe or use arrows to cycle quotes. */
export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const n = testimonials.length;
  const go = (d: number) => {
    setDir(d);
    setIdx((i) => (i + d + n) % n);
  };
  const t = testimonials[idx];

  return (
    <section className="container-x py-16 md:py-32" aria-labelledby="testimonials">
      <div className="mb-10 text-center md:mb-16">
        <p className="label mb-4">(Testimonials)</p>
        <h2 id="testimonials" className="display text-[clamp(2.5rem,7vw,8rem)] leading-[0.9]">
          Apparently,
          <br />
          they like us
        </h2>
      </div>

      <div className="inverted relative overflow-hidden rounded-[2rem] bg-blueberry text-cream md:rounded-[3rem]">
        <div className="grid min-h-[30rem] md:min-h-[34rem]">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.figure
              key={idx}
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                else if (info.offset.x > 80) go(-1);
              }}
              initial={{ x: dir * 80, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: dir * -80, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              data-cursor="drag"
              className="flex cursor-grab flex-col items-center justify-center gap-8 px-6 py-16 text-center md:px-24 md:py-24"
            >
              <Image
                src={t.avatar}
                alt={`Portrait of ${t.name}`}
                width={96}
                height={96}
                draggable={false}
                className="h-20 w-20 rounded-full border-2 border-cream object-cover md:h-24 md:w-24"
              />
              <blockquote className="display max-w-4xl text-[clamp(1.5rem,3.6vw,3.75rem)] leading-[1.05]">
                “{t.quote}”
              </blockquote>
              <figcaption>
                <p className="font-display text-lg font-bold uppercase md:text-2xl">{t.name}</p>
                <p className="label opacity-70">{t.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="absolute inset-x-5 bottom-5 flex items-center justify-between md:inset-x-10 md:bottom-8">
          <span className="label" aria-live="polite">
            {String(idx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <div className="flex gap-3">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                aria-label={d < 0 ? 'Previous testimonial' : 'Next testimonial'}
                onClick={() => go(d)}
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream text-lg transition-colors hover:bg-cream hover:text-blueberry md:h-14 md:w-14"
              >
                {d < 0 ? '←' : '→'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
