import { projects } from '@/content/projects';
import ProjectCard from '@/components/work/ProjectCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import CtaHeading from '@/components/home/CtaHeading';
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

      {/* Breather panel: compact ink block with doodles and an animated headline */}
      <div className="relative my-8 overflow-hidden rounded-3xl md:my-6">
        <div aria-hidden className="pointer-events-none absolute left-[5%] top-6 hidden text-blueberry md:block">
          <Star className="h-10 w-10 animate-spin-slow" />
        </div>
        <div aria-hidden className="pointer-events-none absolute right-[5%] top-5 text-blueberry">
          <Sparkle className="h-7 w-7 animate-pulse md:h-12 md:w-12" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 px-6 py-12 text-center md:gap-7 md:py-16">
          <CtaHeading />
          <Button href="/work" variant="solid" className="md:px-10 md:py-4 md:text-lg">
            All work →
          </Button>
          <div className="absolute bottom-4 right-6 hidden origin-bottom-right scale-90 md:block">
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
