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

/** ZYLA artwork: `w`/`h` are the exported JPEG sizes so each frame keeps its own ratio. */
const z = (n: number, w: number, h: number, alt: string): Img => ({
  src: `/work/zyla/${String(n).padStart(2, '0')}.jpg`,
  alt,
  w,
  h,
});

/** Parker artwork: `w`/`h` are the exported JPEG sizes. */
const pk = (n: number, h: number, alt: string): Img => ({
  src: `/work/parker/${String(n).padStart(2, '0')}.jpg`,
  alt,
  w: 1800,
  h,
});

export const projects: Project[] = [
  {
    slug: 'zyla-gummy-supplement-branding',
    title: 'ZYLA',
    category: 'Health & Wellness',
    client: 'ZYLA',
    year: '2026',
    role: 'Brand identity and packaging',
    services: ['Brand Identity', 'Packaging Design', 'Icon Design', 'Art Direction'],
    tags: ['Brand Identity', 'Packaging Design', 'Icon Design', 'Art Direction'],
    featured: true,
    icon: '/work/zyla/icon.png',
    card: '/work/zyla/04.jpg',
    seo: {
      title: 'ZYLA | Gummy Supplement Branding & Packaging Design',
      description:
        'Explore ZYLA’s gummy supplement branding, with colour-coded packaging and distinct icons across six formulas, plus campaign and e-commerce visuals.',
    },
    intro:
      'Colour-coded branding and packaging for six functional gummy supplements: Focus, Glow, Sport, Chill, Sleep and Energy.',
    cover: { src: '/work/zyla/01.jpg', alt: 'ZYLA supplement canisters floating against a blue sky' },
    story: [
      {
        heading: 'The Context',
        paragraphs: [
          'ZYLA is a wellness brand with six functional gummy supplements built around everyday routines. The branding challenge was to give Focus, Glow, Sport, Chill, Sleep and Energy distinct personalities while making them recognisable as part of the same range.',
          'The visual identity needed to feel playful and approachable for a younger audience, with packaging that made each formula easy to identify at a glance.',
        ],
      },
      {
        heading: 'The Solution',
        paragraphs: [
          'A geometric wordmark and a consistent label layout anchor ZYLA’s supplement packaging design. Each formula has its own colour and icon, from the lime-green lightning bolt for Energy to the crescent moon for Sleep. The same visual cues carry from the cylindrical canisters to the individual gummy wrappers.',
          'The identity extends to social content, outdoor campaign mockups, an e-commerce concept and branded merchandise. Lifestyle imagery puts each product in a familiar setting, from Sport on the court to Sleep beside the bed.',
        ],
      },
    ],
    blocks: [
      { type: 'full', image: z(2, 1800, 579, 'ZYLA wordmark') },
      { type: 'full', image: z(3, 1800, 944, 'A brighter, healthier you: ZYLA campaign headline') },
      { type: 'two-col', images: [z(4, 1768, 2035, 'ZYLA Glow canister held up to the sky'), z(5, 1768, 2035, 'Gummy and ZYLA stickers')] },
      { type: 'full', image: z(6, 1800, 995, 'ZYLA Sport gummies on a tennis court') },
      { type: 'full', image: z(7, 1800, 903, 'The six ZYLA canisters in a row') },
      { type: 'two-col', images: [z(8, 1800, 2069, 'ZYLA Chill canister under a gold cloche'), z(9, 1686, 2076, 'ZYLA Chill canister balanced on a head')] },
      { type: 'full', image: z(10, 1800, 1000, 'Hoodie lifestyle shot with the ZYLA range') },
      { type: 'full', image: z(11, 1800, 1055, 'ZYLA outdoor campaign mockup') },
      { type: 'full', image: z(12, 1800, 1001, 'ZYLA social content') },
      { type: 'two-col', images: [z(13, 1704, 1989, 'Silk pillow lifestyle shot'), z(14, 1734, 1989, 'ZYLA Sleep canister beside the bed')] },
      { type: 'full', image: z(15, 1800, 1040, 'ZYLA e-commerce concept on a laptop') },
      { type: 'two-col', images: [z(16, 1768, 2035, 'ZYLA business card'), z(17, 1768, 2035, 'ZYLA branded cap with pins')] },
      { type: 'two-col', images: [z(18, 1727, 2049, 'ZYLA Energy keychain'), z(19, 1727, 2049, 'ZYLA Chill tote bag')] },
      { type: 'full', image: z(20, 1800, 1005, 'Friends holding ZYLA canisters') },
      { type: 'two-col', images: [z(21, 1772, 2136, 'Taping up a ZYLA shipping box'), z(22, 1772, 2136, 'ZYLA gift box packaging')] },
      { type: 'full', image: z(23, 1800, 1030, 'ZYLA canisters and gummy wrappers styled on colour blocks') },
    ],
  },
  {
    slug: 'parker-hvac-website-redesign',
    title: 'Parker',
    category: 'Heating, Ventilation & Air Conditioning (HVAC)',
    client: 'Parker Heating & Cooling',
    year: '2025',
    role: 'Brand identity and UI/UX design',
    services: ['Brand Identity', 'Logo Design', 'HVAC Website Redesign', 'Responsive UI/UX Design', 'Social Media Design'],
    tags: ['Brand Identity', 'Logo Design', 'HVAC Website Redesign', 'Responsive UI/UX Design', 'Social Media Design'],
    featured: true,
    icon: '/work/parker/icon.png',
    card: '/work/parker/card.jpg',
    seo: {
      title: 'Parker | HVAC Website Redesign & Branding',
      description:
        'Explore Parker’s HVAC website redesign and branding, featuring responsive layouts, clear service navigation and a new heating and cooling logo.',
    },
    intro:
      'A website redesign and brand identity for Parker, an HVAC company: clear services, responsive layouts and a logo that pairs a snowflake with a flame.',
    cover: { src: '/work/parker/09.jpg', alt: 'Parker homepage layout with imagery' },
    story: [
      {
        heading: 'The Context',
        paragraphs: [
          'Parker provides heating, cooling and ventilation services for year-round home comfort. The HVAC website redesign focused on making it easier for homeowners to find the right service, understand what to expect and request help.',
          'The project also needed a consistent brand identity that would carry across the website and social media, with a layout that worked just as well on a phone as on a desktop.',
        ],
      },
      {
        heading: 'The Solution',
        paragraphs: [
          'The redesign puts core HVAC services front and centre, with dedicated sections for heating, air conditioning and ventilation. Prominent enquiry buttons give visitors a clear next step, while technician photography and a project gallery show the kinds of installations and repairs Parker handles.',
          'A logo that pairs a snowflake with a flame captures both sides of the business. Deep orange, dark blue and Neue Montreal typography tie the identity together across responsive website layouts and social media graphics.',
        ],
      },
    ],
    blocks: [
      { type: 'full', image: pk(1, 1543, 'Parker HVAC website on a desktop monitor') },
      { type: 'full', image: pk(2, 1534, 'Parker project overview: a modern, clean HVAC redesign') },
      { type: 'full', image: pk(3, 1530, 'Parker logo on an outdoor air conditioning unit') },
      { type: 'full', image: pk(4, 1579, 'Parker app icon and mobile website') },
      { type: 'full', image: pk(5, 1414, 'Technicians servicing an air conditioning unit') },
      { type: 'full', image: pk(6, 1543, 'Parker website on a desktop display') },
      { type: 'full', image: pk(7, 1543, 'Parker services page on a laptop') },
      { type: 'long', image: pk(8, 2769, 'Neue Montreal typography and Parker colour palette') },
      { type: 'full', image: pk(10, 2622, 'Responsive layout grids for desktop, tablet and mobile') },
      { type: 'long', image: pk(11, 4935, 'Parker responsive website screens') },
      { type: 'long', image: pk(12, 3689, 'Parker mobile website sections') },
      { type: 'full', image: pk(13, 1542, 'Quality you can trust: Parker service statistics') },
      { type: 'full', image: pk(14, 2042, 'Parker mobile website screens') },
      { type: 'full', image: pk(15, 2983, 'Parker services and project gallery') },
      { type: 'full', image: pk(16, 1543, 'Parker professional heating and cooling solutions') },
    ],
  },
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
/** The `n` projects that follow `slug` in the list (wrapping), never including `slug` itself. */
export const getMoreProjects = (slug: string, n = 3) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return Array.from({ length: Math.min(n, projects.length - 1) }, (_, k) => projects[(i + 1 + k) % projects.length]);
};
