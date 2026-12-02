import { site } from '@/content/site';
import MagneticButton from '@/components/ui/MagneticButton';
import SplitText from '@/components/ui/SplitText';

/** Inverted closing CTA, reused on Home and About. */
export default function ContactCTA() {
  return (
    <section className="inverted bg-blueberry py-20 text-cream md:py-40" aria-labelledby="cta">
      <div className="container-x">
        <p className="label mb-6">(Got a project?)</p>
        <h2 id="cta" className="display text-mega">
          <span className="block">
            <SplitText text="LET'S" />
          </span>
          <span className="block">
            <SplitText text="TALK." delay={0.15} />
          </span>
        </h2>
        <div className="mt-12 flex flex-col items-start gap-10 md:mt-20 md:flex-row md:items-end md:justify-between">
          <MagneticButton href="/contact" className="h-36 w-36 text-lg md:h-56 md:w-56 md:text-2xl">
            Start →
          </MagneticButton>
          <div className="space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="display block text-2xl underline-offset-8 hover:underline md:text-5xl"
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
  );
}
