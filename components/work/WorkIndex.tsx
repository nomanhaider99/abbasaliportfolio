'use client';
import { projects } from '@/content/projects';
import ProjectCard from './ProjectCard';

export default function WorkIndex() {
  return (
    <section className="container-x pb-24 pt-32 md:pb-40 md:pt-44">
      <div className="mb-10 md:mb-16">
        <h1 className="display text-mega">
          Work <sup className="label align-super">({String(projects.length).padStart(2, '0')})</sup>
        </h1>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:gap-x-6 md:gap-y-14 lg:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            index={i}
            aspect={i % 3 === 1 ? 'aspect-square lg:aspect-[4/5]' : 'aspect-square'}
          />
        ))}
      </div>
    </section>
  );
}
