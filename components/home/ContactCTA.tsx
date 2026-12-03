import { site } from '@/content/site';
import MagneticButton from '@/components/ui/MagneticButton';
import SplitText from '@/components/ui/SplitText';
import Marked from '@/components/ui/ScribbleDraw';
import Scallop from '@/components/ui/Scallop';
import { Star, Sparkle } from '@/components/ui/Doodles';

/** Inverted closing CTA, reused on Home and About. */
export default function ContactCTA() {
  return (
    <>
      <Scallop className="-mb-px" />
      <section className="inverted relative overflow-hidden bg-ink py-20 text-cream md:py-40" aria-labelledby="cta">
        <div aria-hidden className="pointer-events-none absolute right-[8%] top-12 hidden md:block">
          <Star className="h-24 w-24 animate-spin-slow text-blueberry" />
        </div>
        <div aria-hidden className="pointer-events-none absolute right-[22%] top-40 hidden md:block">
          <Sparkle className="h-10 w-10 text-blueberry" />
        </div>
        <div className="container-x relative">
          <p className="label mb-6">(Got a project?)</p>
          <h2 id="cta" className="display text-mega">
            <span className="block">
              <SplitText text="LET'S" />
            </span>
            <span className="block">
              <Marked variant="circle" markClassName="text-blueberry">
                <SplitText text="TALK." delay={0.15} />
              </Marked>
            </span>
          </h2>
          <div className="mt-12 flex flex-col items-start gap-10 md:mt-20 md:flex-row md:items-end md:justify-between">
            <MagneticButton href="/contact" className="h-36 w-36 text-lg md:h-56 md:w-56 md:text-2xl">
              Start →
            </MagneticButton>
            <div className="min-w-0 space-y-4">
              <a
                href={`mailto:${site.email}`}
                className="display block break-words text-2xl underline-offset-8 hover:underline md:text-4xl lg:text-5xl"
              >
                {site.email}
              </a>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm uppercase">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
