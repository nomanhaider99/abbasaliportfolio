import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, getProject, getNextProject } from '@/content/projects';
import ProjectHero from '@/components/work/ProjectHero';
import ProjectBlocks from '@/components/work/ProjectBlocks';
import NextProject from '@/components/work/NextProject';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.intro,
    openGraph: {
      title: `${p.title} — Abbas Ali`,
      description: p.intro,
      images: [{ url: p.cover.src, alt: p.cover.alt }],
    },
    twitter: { card: 'summary_large_image', images: [p.cover.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <article>
      <ProjectHero project={project} />
      <section className="container-x pb-6 md:pb-12">
        <p className="label mb-4">(Overview)</p>
        <p className="display max-w-6xl text-big md:text-[clamp(1.75rem,3.5vw,3.5rem)]">{project.intro}</p>
      </section>
      <ProjectBlocks blocks={project.blocks} />
      <NextProject project={getNextProject(slug)} />
    </article>
  );
}
