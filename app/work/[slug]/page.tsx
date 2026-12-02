import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, getProject, getMoreProjects } from '@/content/projects';
import ProjectHero from '@/components/work/ProjectHero';
import ProjectInfo from '@/components/work/ProjectInfo';
import ProjectBlocks from '@/components/work/ProjectBlocks';
import MoreWorks from '@/components/work/MoreWorks';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = p.seo?.title ?? p.title;
  const description = p.seo?.description ?? p.intro;
  return {
    title: p.seo ? { absolute: title } : title,
    description,
    openGraph: {
      title: p.seo ? title : `${p.title} — Abbas Ali`,
      description,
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
      <ProjectInfo project={project} />
      <ProjectBlocks blocks={project.blocks} />
      <MoreWorks projects={getMoreProjects(slug)} />
    </article>
  );
}
