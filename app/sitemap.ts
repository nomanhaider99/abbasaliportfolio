import type { MetadataRoute } from 'next';
import { site } from '@/content/site';
import { projects } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/work', '/about', '/contact'].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
  }));
  const work = projects.map((p) => ({ url: `${site.url}/work/${p.slug}`, lastModified: new Date() }));
  return [...pages, ...work];
}
