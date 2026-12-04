'use client';
import { motion } from 'framer-motion';
import SplitText from '@/components/ui/SplitText';

/** Closing headline: words pop in (letters react to the pointer), then an orange highlighter wipes in behind "whole page". */
export default function CtaHeading() {
  return (
    <h3 className="display max-w-5xl text-[clamp(1.9rem,4.6vw,5rem)] leading-[1.02]">
      <SplitText text="We could keep going," by="word" interactive />{' '}
      <span className="text-blueberry">
        <SplitText text="but there's a" by="word" delay={0.15} interactive />
      </span>{' '}
      <span className="relative inline-block px-2 md:px-3">
        <motion.span
          aria-hidden
          className="absolute inset-x-0 inset-y-[6%] origin-left -rotate-1 rounded-md bg-blueberry"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="relative text-cream">
          <SplitText text="whole page" by="word" delay={0.35} interactive />
        </span>
      </span>{' '}
      <SplitText text="for that." by="word" delay={0.5} interactive />
    </h3>
  );
}
