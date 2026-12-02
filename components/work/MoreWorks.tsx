import type { Project } from '@/content/types';
import ProjectCard from './ProjectCard';
import Button from '@/components/ui/Button';

/** "More works" row at the end of a project page. */
export default function MoreWorks({ projects }: { projects: Project[] }) {
  return (
    <section className="container-x py-16 md:py-32" aria-labelledby="more-works">
      <div className="mb-10 text-center md:mb-16">
        <p className="label mb-4">(Keep exploring)</p>
        <h2 id="more-works" className="display text-[clamp(2.5rem,8vw,9rem)] leading-[0.9]">
          More
          <br />
          works
        </h2>
      </div>
      <div className="grid items-start gap-8 md:grid-cols-3 md:gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} aspect={i === 1 ? 'aspect-[4/5]' : 'aspect-square'} />
        ))}
      </div>
      <div className="mt-12 text-center md:mt-16">
        <Button href="/work">All work →</Button>
      </div>
    </section>
  );
}
