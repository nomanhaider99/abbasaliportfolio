import type { Project, Block, Img } from './types';

/**
 * Real work, sourced from Abbas Ali's Behance profile (behance.net/abbasahmed16).
 * Intro copy and client names are drafts derived from the project titles: edit freely.
 */

const img = (slug: string, file: string, alt: string, w = 1400, h = 1095): Img => ({
  src: `/work/${slug}/${file}`,
  alt,
  w,
  h,
});

/** Turn a list of same-size images into a full-width opener followed by two-column rows. */
function sheet(slug: string, count: number, label: string): Block[] {
  const n = (i: number) => `${String(i).padStart(2, '0')}.jpg`;
  const blocks: Block[] = [{ type: 'full', image: img(slug, n(1), `${label} 1`) }];
  for (let i = 2; i <= count; i += 2) {
    blocks.push(
      i + 1 <= count
        ? {
            type: 'two-col',
            images: [img(slug, n(i), `${label} ${i}`), img(slug, n(i + 1), `${label} ${i + 1}`)],
          }
        : { type: 'full', image: img(slug, n(i), `${label} ${i}`) },
    );
  }
  return blocks;
}

export const projects: Project[] = [
  {
    slug: 'logofolio-2024',
    title: 'Logofolio 2024',
    client: 'Independent',
    year: '2024',
    role: 'Logo designer',
    services: ['Logo', 'Branding'],
    featured: true,
    intro:
      'A collection of logo marks designed across 2024: simple, memorable symbols built to hold up at any size and on any surface.',
    cover: { src: '/work/logofolio-2024/01.jpg', alt: 'Logofolio 2024 cover' },
    blocks: sheet('logofolio-2024', 13, 'Logofolio 2024, logo'),
  },
  {
    slug: 'it-company-branding',
    title: 'IT Company Branding',
    client: 'Web Geek Technologies',
    year: '2023',
    role: 'Brand designer',
    services: ['Branding', 'Logo', 'Graphic Design'],
    featured: true,
    intro:
      'A complete brand identity for Web Geek Technologies: logo, colour and collateral that feel modern, trustworthy and technical.',
    cover: { src: '/work/it-company-branding/01.jpg', alt: 'IT company branding cover' },
    blocks: sheet('it-company-branding', 9, 'IT company branding, board'),
  },
  {
    slug: 'bubble-tea-packaging',
    title: 'Bubble Tea Packaging',
    client: 'Bubble tea brand',
    year: '2023',
    role: 'Packaging designer',
    services: ['Packaging', 'Graphic Design'],
    featured: true,
    intro:
      'Playful, colourful packaging for a bubble tea brand, designed to stand out on the shelf and in the hand.',
    cover: { src: '/work/bubble-tea-packaging/02.jpg', alt: 'Bubble tea packaging cover' },
    blocks: [
      { type: 'full', image: img('bubble-tea-packaging', '01.jpg', 'Bubble tea packaging overview', 1400, 788) },
      {
        type: 'two-col',
        images: [
          img('bubble-tea-packaging', '02.jpg', 'Bubble tea packaging detail', 1400, 1400),
          img('bubble-tea-packaging', '03.jpg', 'Bubble tea packaging mockup', 1400, 1029),
        ],
      },
    ],
  },
  {
    slug: 'fitness-website',
    title: 'Fitness Website',
    client: 'Fitness brand',
    year: '2024',
    role: 'UI designer',
    services: ['Web Design', 'UI/UX'],
    featured: true,
    intro:
      'A bold, energetic website design for a fitness brand: clear sections, strong imagery and calls to action that keep people moving.',
    cover: { src: '/work/fitness-website/cover.jpg', alt: 'Fitness website design cover' },
    blocks: [
      { type: 'long', image: img('fitness-website', '01.png', 'Fitness website full-page design', 1400, 6959) },
    ],
  },
  {
    slug: 'music-website',
    title: 'Music Website',
    client: 'Music brand',
    year: '2024',
    role: 'UI designer',
    services: ['Web Design', 'UI/UX'],
    featured: true,
    intro:
      'A website concept for a music brand, built around rhythm, contrast and easy discovery of the sounds and artists.',
    cover: { src: '/work/music-website/cover.jpg', alt: 'Music website design cover' },
    blocks: [
      { type: 'long', image: img('music-website', '01.png', 'Music website full-page design', 1400, 5162) },
    ],
  },
  {
    slug: 'real-estate-ad',
    title: 'Real Estate Marketing AD',
    client: 'Real estate company',
    year: '2025',
    role: 'Graphic designer',
    services: ['Graphic Design', 'Advertising'],
    featured: true,
    intro:
      'A marketing creative for a real estate company: a clean social media ad that puts the property and the offer first.',
    cover: { src: '/work/real-estate-ad/01.jpg', alt: 'Real estate marketing ad cover' },
    blocks: [
      { type: 'full', image: img('real-estate-ad', '01.jpg', 'Real estate marketing creative', 1400, 1400) },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
