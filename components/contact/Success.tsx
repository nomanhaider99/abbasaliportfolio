'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '@/lib/utils';
import Button from '@/components/ui/Button';

/** Thank-you state with a two-colour confetti burst (cream + blueberry). */
export default function Success({ name }: { name: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c || prefersReducedMotion()) return;
    const ctx = c.getContext('2d')!;
    const dpr = window.devicePixelRatio || 1;
    const w = (c.width = c.offsetWidth * dpr);
    const h = (c.height = c.offsetHeight * dpr);
    const colors = ['#FC3F1A', '#FFFFFF'];
    const parts = Array.from({ length: 120 }, (_, i) => {
      const a = Math.random() * Math.PI * 2;
      const s = (4 + Math.random() * 10) * dpr;
      return {
        x: w / 2,
        y: h / 2,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 4 * dpr,
        r: (4 + Math.random() * 8) * dpr,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.4,
        c: colors[i % 2],
      };
    });
    let raf = 0;
    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p) => {
        p.vy += 0.25 * dpr;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.strokeStyle = '#FC3F1A';
        ctx.lineWidth = 2 * dpr;
        ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
        ctx.strokeRect(-p.r, -p.r / 2, p.r * 2, p.r);
        ctx.restore();
      });
      if (++t < 180) raf = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative flex min-h-[28rem] flex-col items-start justify-center" role="status">
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]" />
      <motion.h2
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="display text-huge"
      >
        Thank
        <br />
        you{name ? `, ${name.split(' ')[0]}` : ''}!
      </motion.h2>
      <p className="mt-6 max-w-md text-lg">Your message is in. I will get back to you within 1–2 working days.</p>
      <div className="mt-8">
        <Button href="/work">See the work →</Button>
      </div>
    </div>
  );
}
