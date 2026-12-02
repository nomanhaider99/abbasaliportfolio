import type { Project, Block } from './types';

const gallery = (slug: string, name: string, hexes: string[]): Block[] => [
  { type: 'full', image: { src: `/work/${slug}/1.svg`, alt: `${name} hero artwork` } },
  {
    type: 'text',
    heading: 'The challenge',
    body: 'Placeholder copy: describe the brief, the audience and what success looked like. Replace this with the real story behind the project.',
  },
  {
    type: 'two-col',
    images: [
      { src: `/work/${slug}/2.svg`, alt: `${name} detail one` },
      { src: `/work/${slug}/4.svg`, alt: `${name} detail two` },
    ],
  },
  {
    type: 'color-palette',
    colors: [
      { name: 'Primary', hex: hexes[0] },
      { name: 'Secondary', hex: hexes[1] },
      { name: 'Accent', hex: hexes[2] },
    ],
  },
  {
    type: 'mockup-on-color',
    color: hexes[0],
    image: { src: `/work/${slug}/3.svg`, alt: `${name} mockup` },
  },
  {
    type: 'quote',
    quote: 'Placeholder client quote about how great the final result turned out.',
    author: `${name} team`,
  },
  {
    type: 'three-col',
    images: [
      { src: `/work/${slug}/2.svg`, alt: `${name} application one` },
      { src: `/work/${slug}/4.svg`, alt: `${name} application two` },
      { src: `/work/${slug}/1.svg`, alt: `${name} application three` },
    ],
  },
];

const make = (
  slug: string,
  title: string,
  client: string,
  year: string,
  role: string,
  services: string[],
  intro: string,
  hexes: string[],
  featured = true,
): Project => ({
  slug,
  title,
  client,
  year,
  role,
  services,
  featured,
  intro,
  cover: { src: `/work/${slug}/cover.svg`, alt: `${title} cover` },
  blocks: gallery(slug, title, hexes),
});

export const projects: Project[] = [
  make('nova-coffee', 'Nova Coffee', 'Nova Coffee Co.', '2025', 'Brand designer', ['Logo', 'Branding', 'Packaging'],
    'A warm, loud identity for a specialty roaster. Placeholder text: swap in the real project summary.', ['#F25C3B', '#FFE9D2', '#2B1B1B']),
  make('orbit-bank', 'Orbit Bank', 'Orbit Financial', '2025', 'Product designer', ['App Design', 'UI/UX'],
    'A mobile banking app that makes money feel friendly. Placeholder text: swap in the real project summary.', ['#1FA67A', '#F4FFE0', '#0B3D2E']),
  make('pixel-pop', 'Pixel Pop', 'Pixel Pop Games', '2024', 'Art director', ['Graphic Design', 'Branding'],
    'Playful graphics and merch for an indie game studio. Placeholder text: swap in the real project summary.', ['#FFC21A', '#2B1B6B', '#FFFFFF']),
  make('lumen-studio', 'Lumen Studio', 'Lumen Architects', '2024', 'Web designer', ['Web Design', 'Development'],
    'A portfolio site for an architecture studio, built around light. Placeholder text: swap in the real project summary.', ['#7B4DFF', '#FFD9F0', '#1A0B4D']),
  make('field-notes', 'Field Notes', 'Field Notes Magazine', '2023', 'Graphic designer', ['Graphic Design', 'Editorial'],
    'Editorial design for a print-first nature magazine. Placeholder text: swap in the real project summary.', ['#FF7BAC', '#3A0F2E', '#FFF0F5']),
  make('tidal-app', 'Tidal', 'Tidal Fitness', '2023', 'Lead designer', ['App Design', 'Logo', 'Web Design'],
    'A swim-tracking app with a bold, wave-driven identity. Placeholder text: swap in the real project summary.', ['#12B5CB', '#032B3A', '#E0FBFF']),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
