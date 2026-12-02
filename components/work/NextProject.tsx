import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/content/types';

/** Big link to the next project; its cover previews on hover. */
export default function NextProject({ project }: { project: Project }) {
  return (
    <section className="inverted overflow-hidden bg-blueberry text-cream" aria-label="Next project">
      <Link
        href={`/work/${project.slug}`}
        data-cursor="view"
        className="group relative block px-5 py-20 md:px-10 md:py-40"
      >
        <div className="relative z-10">
          <p className="label mb-4">(Next project)</p>
          <p className="display text-mega transition-transform duration-500 group-hover:translate-x-4">
            {project.title} →
          </p>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <Image src={project.cover.src} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-blueberry/55" />
        </div>
      </Link>
    </section>
  );
}
