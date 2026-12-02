import Image from 'next/image';
import { projects } from '@/content/projects';
import ProjectCard from '@/components/work/ProjectCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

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

      {/* Breather panel over a blurred collage */}
      <div className="relative my-8 overflow-hidden rounded-3xl md:my-6">
        <div aria-hidden className="absolute inset-0 grid grid-cols-3">
          {featured.slice(2, 5).map((p) => (
            <div key={p.slug} className="relative">
              <Image src={p.cover.src} alt="" fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-blueberry/70" aria-hidden />
        <div className="inverted relative z-10 flex flex-col items-center gap-6 px-6 py-16 text-center text-cream md:py-28">
          <p className="display max-w-3xl text-[clamp(1.75rem,4.5vw,4.5rem)] leading-[0.95]">
            We could keep going, but there&apos;s a whole page for that.
          </p>
          <Button href="/work" variant="invert-solid" className="md:px-12 md:py-5 md:text-xl">
            All work →
          </Button>
          <div className="absolute -right-2 -top-4 hidden md:block">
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
