import { projects } from '@/content/projects';
import ProjectCard from '@/components/work/ProjectCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SplitText from '@/components/ui/SplitText';
import ScrollMarquee from '@/components/ui/ScrollMarquee';
import Marked from '@/components/ui/ScribbleDraw';
import { Star, Sparkle } from '@/components/ui/Doodles';

/** Centred title, 3-column grid, then a "there's a whole page for that" panel. */
export default function SelectedWork() {
  const featured = projects.filter((p) => p.featured);
  const first = featured.slice(0, 3);
  const second = featured.slice(3, 6);

  return (
    <section className="container-x pb-16 pt-20 md:pb-32 md:pt-32" aria-labelledby="selected-work">
      <div className="mb-10 text-center md:mb-16">
        <p className="label mb-4">(Featured projects)</p>
        <h2 id="selected-work" className="display text-[clamp(2.5rem,7vw,8rem)] leading-[0.9]">
          Selected
          <br />
          Works
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {first.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} priority={i === 0} aspect={i === 1 ? 'aspect-[4/5]' : 'aspect-square'} />
        ))}
      </div>

      {/* Breather panel: ink block with a drifting word marquee, spinning doodles and a staggered headline */}
      <div className="inverted grain relative my-8 overflow-hidden rounded-3xl bg-ink text-cream md:my-6">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 -rotate-3 opacity-[0.07]">
          <ScrollMarquee
            items={['Logos', 'Branding', 'Graphics', 'Web', 'Apps']}
            direction={-1}
            duration={40}
            inverted={false}
            className="!border-0 !bg-transparent !py-0 !text-cream !text-7xl md:!text-[11rem]"
          />
        </div>
        <div aria-hidden className="pointer-events-none absolute left-[6%] top-8 hidden text-blueberry md:block">
          <Star className="h-14 w-14 animate-spin-slow" />
        </div>
        <div aria-hidden className="pointer-events-none absolute bottom-10 right-[8%] text-blueberry">
          <Sparkle className="h-8 w-8 animate-pulse md:h-14 md:w-14" />
        </div>
        <div aria-hidden className="pointer-events-none absolute bottom-[-4.5rem] left-[-3rem] h-40 w-40 rounded-full bg-blueberry md:h-64 md:w-64" />

        <div className="relative z-10 flex flex-col items-center gap-8 px-6 py-20 text-center md:gap-10 md:py-36">
          <p className="label">(There&apos;s more)</p>
          <h3 className="display max-w-4xl text-[clamp(2rem,5.5vw,6rem)] leading-[0.92]">
            <span className="block">
              <SplitText text="We could keep going," by="word" />
            </span>
            <span className="block text-blueberry">
              <SplitText text="but there's a" by="word" delay={0.15} />
            </span>
            <span className="block">
              <Marked variant="underline" markClassName="text-blueberry">
                <SplitText text="whole page" by="word" delay={0.3} />
              </Marked>{' '}
              <SplitText text="for that." by="word" delay={0.45} />
            </span>
          </h3>
          <Button href="/work" variant="invert-solid" className="md:px-12 md:py-5 md:text-xl">
            All work →
          </Button>
          <div className="absolute -right-2 -top-6 hidden md:block">
            <Badge rotate={12}>
              {projects.length}
              <br />
              projects
            </Badge>
          </div>
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {second.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i + 3} aspect={i === 1 ? 'aspect-[4/5]' : 'aspect-square'} />
        ))}
      </div>
    </section>
  );
}
