'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@/lib/useGSAP';
import { isTouch, prefersReducedMotion } from '@/lib/utils';
import SplitText from '@/components/ui/SplitText';
import ScrollMarquee from '@/components/ui/ScrollMarquee';
import Marked from '@/components/ui/ScribbleDraw';
import { Star, Sparkle, Squiggle, Arrow, Spiral } from '@/components/ui/Doodles';

// Floating "characters": project thumbnails that drift and react to the mouse.
const floaters = [
  { i: 0, cls: 'left-[4%] top-[57%] w-[38vw] md:left-[3%] md:top-[24%] md:w-[13vw]', depth: 40, rot: -8 },
  { i: 1, cls: 'right-[5%] top-[55%] w-[38vw] md:right-[2%] md:top-[40%] md:w-[14vw]', depth: -60, rot: 7 },
  { i: 2, cls: 'left-[16%] bottom-[34%] hidden w-[12vw] md:block', depth: -30, rot: 5 },
];
const bannerA = ['GOOD LOOKS INCLUDED', "LET'S MAKE IT MAKE SENSE"];
const bannerB = ['LOGOS', 'BRANDING', 'GRAPHICS', 'WEB', 'APPS'];

/** Orange sticker-style pill that overlaps the headline. */
function Tag({ children, className, rot }: { children: React.ReactNode; className?: string; rot: number }) {
  return (
    <span
      aria-hidden
      data-float
      style={{ rotate: `${rot}deg` }}
      className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-full bg-blueberry px-3 py-1.5 ring-2 ring-cream font-display text-xs font-bold normal-case leading-none tracking-normal text-cream min-[400px]:px-4 min-[400px]:py-2 md:px-5 md:py-3 md:text-base ${className}`}
    >
      {children}
    </span>
  );
}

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
    gsap.utils.toArray<HTMLElement>('[data-spin]').forEach((el) => {
      gsap.to(el, { rotation: 360, duration: 14, repeat: -1, ease: 'none' });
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
    // Click anywhere on the hero: a little burst of stars.
    const burst = (e: MouseEvent) => {
      const host = root.current;
      if (!host || (e.target as HTMLElement).closest('a,button')) return;
      const rect = host.getBoundingClientRect();
      for (let k = 0; k < 9; k++) {
        const s = document.createElement('span');
        s.setAttribute('aria-hidden', 'true');
        s.className = 'pointer-events-none absolute z-[20] text-blueberry';
        const size = 14 + Math.random() * 20;
        s.style.cssText += `left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;width:${size}px;height:${size}px;margin:-${size / 2}px 0 0 -${size / 2}px`;
        s.innerHTML =
          '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0Z" fill="currentColor"/></svg>';
        host.appendChild(s);
        const a = (k / 9) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 70 + Math.random() * 90;
        gsap.to(s, {
          x: Math.cos(a) * dist,
          y: Math.sin(a) * dist + 30,
          rotation: Math.random() * 360,
          scale: 0,
          duration: 0.9 + Math.random() * 0.4,
          ease: 'power2.out',
          onComplete: () => s.remove(),
        });
      }
    };
    window.addEventListener('mousemove', move);
    root.current?.addEventListener('click', burst);
    const host = root.current;
    return () => {
      window.removeEventListener('mousemove', move);
      host?.removeEventListener('click', burst);
    };
  }, root);

  return (
    <section ref={root} className="grain relative min-h-[100svh] overflow-hidden pt-24 md:pt-32">
      <div className="relative mx-auto flex min-h-[calc(100svh-8rem)] max-w-[1920px] flex-col items-center justify-start pb-56 md:pb-72">
        {/* Doodles */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] text-blueberry">
          <div data-depth={-25} className="absolute left-[6%] top-[22%] hidden md:block">
            <div data-spin>
              <Star className="h-14 w-14" />
            </div>
          </div>
          <div data-depth={35} className="absolute right-[7%] top-[16%]">
            <div data-float>
              <Sparkle className="h-10 w-10 md:h-16 md:w-16" />
            </div>
          </div>
          <div data-depth={20} className="absolute left-[4%] top-[62%] hidden md:block">
            <div data-float>
              <Squiggle className="h-8 w-28 -rotate-12" />
            </div>
          </div>
          <div data-depth={-30} className="absolute right-[5%] top-[60%] hidden md:block">
            <div data-spin>
              <Spiral className="h-20 w-20" />
            </div>
          </div>
          <div data-depth={15} className="absolute left-[30%] top-[18%] hidden md:block">
            <Arrow className="h-16 w-16 rotate-[20deg]" />
          </div>
        </div>

        {floaters.map((f) => (
          <div key={f.i} data-depth={f.depth} className={`absolute z-[1] ${f.cls}`}>
            <div data-float style={{ rotate: `${f.rot}deg` }} className={f.i === 0 ? '' : 'overflow-hidden rounded-2xl shadow-[6px_6px_0_#FC3F1A]'}>
              {/* Animated GIF: slow push-in and cross-fades through his work */}
              <Image
                src={`/hero/g${f.i + 1}.gif`}
                alt=""
                width={300}
                height={375}
                unoptimized
                priority
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        ))}

        {/* Phones: large stacked headline (DESIGNS / THAT / REALLY / STICK.) that fills the screen */}
        <h1 className="display relative z-[5] mt-4 px-3 text-center text-[clamp(3.75rem,20vw,5.75rem)] leading-[0.84] md:mt-10 md:px-0 md:text-[clamp(3rem,10vw,11rem)] md:leading-[0.82]">
          <span className="relative block">
            <SplitText text="DESIGNS" waitForPreloader onScroll={false} delay={0.1} interactive />
            <Tag className="left-[34%] top-[22%]" rot={-4}>
              Independent studio
            </Tag>
          </span>
          <span className="relative block">
            <SplitText text="THAT REALLY" waitForPreloader onScroll={false} delay={0.3} interactive />
            <Tag className="left-[6%] top-[38%] md:left-[8%] md:top-[18%]" rot={-8}>
              Branding &amp; design
            </Tag>
          </span>
          <span className="relative block text-blueberry">
            <Marked variant="underline" delay={1.4} markClassName="text-blueberry">
              <SplitText text="STICK." waitForPreloader onScroll={false} delay={0.5} interactive />
            </Marked>
            <Tag className="right-[4%] top-[44%] md:right-[10%] md:top-[34%]" rot={5}>
              No funny business
            </Tag>
          </span>
        </h1>
        <p className="label relative z-[5] mt-6 max-w-sm px-5 text-center !text-base !text-ink md:mt-10 md:!text-base">
          Logos · Branding · Graphics · Web · Apps
        </p>
      </div>

      {/* Two crossing banners that speed up with scroll */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[-5%] bottom-6 z-10 md:bottom-16">
        <ScrollMarquee items={bannerA} direction={1} className="-rotate-3" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-[-5%] bottom-6 z-[9] md:bottom-16">
        <ScrollMarquee
          items={bannerB}
          direction={-1}
          inverted={false}
          duration={34}
          className="rotate-2 !border-0 !bg-ink !text-cream"
        />
      </div>
      <p className="sr-only">Good looks included. Let&apos;s make it make sense.</p>
    </section>
  );
}
