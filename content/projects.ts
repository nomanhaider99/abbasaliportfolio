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

/** H04 artwork: `w`/`h` are the exported JPEG sizes. Most frames are 1400x1050. */
const hz = (n: number, alt: string, w = 1400, h = 1050): Img => ({
  src: `/work/h04/${String(n).padStart(2, '0')}.jpg`,
  alt,
  w,
  h,
});

/** FITCO artwork: 1800px wide JPEGs, `h` is the exported height (most frames are 1800x1029). */
const fc = (n: number, alt: string, h = 1029): Img => ({
  src: `/work/fitco/${String(n).padStart(2, '0')}.jpg`,
  alt,
  w: 1800,
  h,
});

/** XENORA artwork: 1800px wide JPEGs, `h` is the exported height. */
const xn = (n: number, alt: string, h: number): Img => ({
  src: `/work/xenora/${String(n).padStart(2, '0')}.jpg`,
  alt,
  w: 1800,
  h,
});

/** LUNDA artwork: 1800px wide JPEGs, `h` is the exported height. */
const ld = (n: number, alt: string, h: number): Img => ({
  src: `/work/lunda/${String(n).padStart(2, '0')}.jpg`,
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
    slug: 'lunda-padel-branding-sports-ui-ux',
    title: 'LUNDA',
    category: 'Sports, Padel & Sports Technology',
    client: 'LUNDA',
    year: '2026',
    role: 'Brand identity, UI/UX and advertising design',
    services: ['Brand Identity', 'Logo Design', 'Visual Identity', 'Art Direction', 'Website Design', 'Mobile App UI/UX', 'Dashboard Design', 'Sportswear Branding', 'Advertising Design'],
    tags: ['Brand Identity', 'Logo Design', 'Visual Identity', 'Art Direction', 'Website Design', 'Mobile App UI/UX', 'Dashboard Design', 'Sportswear Branding', 'Advertising Design'],
    featured: true,
    icon: '/work/lunda/icon.png',
    card: '/work/lunda/card.jpg',
    seo: {
      title: 'LUNDA | Padel Branding & Sports App UI/UX Design',
      description:
        'Explore LUNDA’s padel branding, featuring a dynamic visual identity, sports app UI/UX, performance analytics dashboards and athletic campaigns.',
    },
    intro:
      'Branding and digital design for a contemporary padel brand: a geometric symbol, bold typography and a palette of electric blue, neon lime, black and soft grey.',
    cover: { src: '/work/lunda/01.jpg', alt: 'LUNDA Padel: two silhouetted players on a deep blue background' },
    story: [
      {
        heading: 'The Context',
        paragraphs: [
          'LUNDA is a contemporary padel brand that brings together competitive sport, player development and technology-driven experiences. Built around the energy and growing culture of padel, the brand connects players, clubs, tournaments and performance insights within a unified digital ecosystem.',
          'The branding challenge was to balance the dynamic personality of a modern sports brand with the precision and functionality of a digital sports platform. The identity needed to feel competitive, accessible and recognisable across physical and digital environments.',
        ],
      },
      {
        heading: 'The Solution',
        paragraphs: [
          'A distinctive geometric symbol, bold typography and a striking colour palette of electric blue, neon lime, black and soft grey establish LUNDA’s contemporary sports brand identity. Dynamic graphic elements and expressive athletic photography capture the movement, intensity and social spirit of padel.',
          'The digital experience combines structured dashboard layouts, tournament discovery, player profiles, rankings, match statistics and AI-powered performance analytics concepts. Intuitive navigation and data visualisation make complex sporting information more accessible.',
          'The visual identity extends across mobile application interfaces, website design, branded sportswear, outdoor advertising and promotional campaigns, creating a cohesive brand experience that connects the court with the digital world.',
        ],
      },
    ],
    blocks: [
      { type: 'full', image: ld(2, 'LUNDA mobile app with neon lime gradients', 1466) },
      { type: 'full', image: ld(3, 'LUNDA tournament dashboard on a monitor', 1466) },
      { type: 'long', image: ld(4, 'LUNDA website: book your court and plan your padel', 2730) },
      { type: 'long', image: ld(5, 'LUNDA website: padel equipment shop', 3246) },
      { type: 'full', image: ld(6, 'LUNDA campaign posters: Padel Decoded, More than Padel, Winners', 1466) },
      { type: 'full', image: ld(7, 'LUNDA campaign posters: Tournaments, Play Smart', 1466) },
      { type: 'full', image: ld(8, 'First game on us: LUNDA outdoor advertising in a metro station', 1442) },
      { type: 'full', image: ld(9, 'LUNDA tone of voice and branded cap', 1466) },
      { type: 'long', image: ld(10, 'LUNDA digital ecosystem: dashboard, court map and app', 3240) },
      { type: 'full', image: ld(11, 'Keep playing, keep creating: LUNDA closing banner', 432) },
    ],
  },
  {
    slug: 'xenora-fintech-branding-ui-ux-design',
    title: 'XENORA',
    category: 'FinTech & Artificial Intelligence',
    client: 'XENORA',
    year: '2026',
    role: 'Brand identity, UI/UX and website design',
    services: ['Brand Identity', 'Logo Design', 'Visual Identity', 'FinTech Branding', 'Mobile App UI/UX', 'Dashboard Design', 'Website Design', 'Art Direction'],
    tags: ['Brand Identity', 'Logo Design', 'Visual Identity', 'FinTech Branding', 'Mobile App UI/UX', 'Dashboard Design', 'Website Design', 'Art Direction'],
    featured: true,
    icon: '/work/xenora/icon.png',
    card: '/work/xenora/card.jpg',
    seo: {
      title: 'XENORA | FinTech Branding & Financial App UI/UX Design',
      description:
        'Explore XENORA’s AI-powered fintech branding, featuring a modern visual identity, financial dashboard, mobile banking UI/UX and website design.',
    },
    intro:
      'Branding and product design for an AI-powered financial management concept: a geometric logo, deep black, crisp white and luminous blue gradients.',
    cover: { src: '/work/xenora/01.jpg', alt: 'XENORA website and app on a tilted laptop with a luminous blue gradient' },
    story: [
      {
        heading: 'The Context',
        paragraphs: [
          'XENORA is an AI-powered financial management concept designed to simplify the way people manage, monitor and understand their money. Combining intelligent financial insights, smart budgeting, predictive analytics and instant transfers, the brand explores a more intuitive approach to digital finance.',
          'The branding challenge was to create a distinctive visual identity that balances technological innovation with trust, simplicity and accessibility. The digital experience needed to make complex financial information feel approachable while establishing a premium presence within the fintech industry.',
        ],
      },
      {
        heading: 'The Solution',
        paragraphs: [
          'A distinctive geometric logo and bold, minimalist typography establish XENORA’s modern, technology-driven brand identity. A sophisticated palette of deep black, crisp white and luminous blue gradients creates a visual language that reflects intelligence, precision and innovation.',
          'The digital design system extends across mobile banking interfaces, financial dashboards and responsive website concepts. Clean layouts, intuitive navigation, data visualisation and structured information hierarchies make financial insights easier to understand.',
          'The identity is further reinforced through outdoor advertising, promotional graphics and digital marketing concepts, creating a cohesive brand experience across every touchpoint.',
        ],
      },
    ],
    blocks: [
      { type: 'full', image: xn(2, 'XENORA logo on white', 1029) },
      { type: 'full', image: xn(3, 'XENORA app icon construction', 945) },
      { type: 'full', image: xn(4, 'XENORA app icon on a phone home screen', 937) },
      { type: 'full', image: xn(5, 'Smart by design, secure by default: XENORA features', 1215) },
      { type: 'full', image: xn(6, 'XENORA brand collage: gradients, wordmark and outdoor advertising', 1349) },
      { type: 'full', image: xn(7, 'XENORA AI agents on a mobile app', 977) },
      { type: 'full', image: xn(8, 'XENORA mobile banking screens', 875) },
      { type: 'full', image: xn(9, 'XENORA mobile app user flow', 1918) },
      { type: 'long', image: xn(10, 'XENORA mobile app screens overview', 2659) },
      { type: 'full', image: xn(11, 'XENORA dashboard on a laptop', 1479) },
      { type: 'full', image: xn(12, 'XENORA dashboard: spending trends and insights', 1127) },
      { type: 'full', image: xn(13, 'XENORA graphic patterns with mobile app screens', 943) },
      { type: 'full', image: xn(14, 'XENORA app and website across devices', 1659) },
      { type: 'long', image: xn(15, 'XENORA website design: give AI a budget', 3456) },
    ],
  },
  {
    slug: 'fitco-fitness-branding-visual-identity',
    title: 'FITCO',
    category: 'Fitness, Training & Sports Performance',
    client: 'FITCO',
    year: '2026',
    role: 'Brand identity, art direction and digital UI/UX',
    services: ['Brand Identity', 'Logo Design', 'Visual Identity', 'Art Direction', 'Sportswear Design', 'Environmental Graphics', 'Digital UI/UX Design'],
    tags: ['Brand Identity', 'Logo Design', 'Visual Identity', 'Art Direction', 'Sportswear Design', 'Environmental Graphics', 'Digital UI/UX Design'],
    featured: true,
    icon: '/work/fitco/icon.png',
    card: '/work/fitco/card.jpg',
    seo: {
      title: 'FITCO | Fitness Branding & Visual Identity Design',
      description:
        'Explore FITCO’s bold fitness branding, featuring a geometric logo, sportswear, gym graphics, digital experiences and a performance-driven visual identity.',
    },
    intro:
      'A powerful visual identity for a fitness and performance brand: an angular geometric symbol, a bold wordmark and a high-contrast red, black and white palette.',
    cover: { src: '/work/fitco/01.jpg', alt: 'FITCO logo over a red athletic photograph' },
    story: [
      {
        heading: 'The Context',
        paragraphs: [
          'FITCO is a fitness and performance brand built around strength, discipline and continuous improvement. The brand brings together physical training and digital fitness experiences, with an emphasis on precision, energy and resilience.',
          'The branding challenge was to create a powerful and recognisable visual identity that reflects the intensity of athletic training while maintaining consistency across fitness environments, digital platforms, sportswear and marketing campaigns.',
        ],
      },
      {
        heading: 'The Solution',
        paragraphs: [
          'An angular geometric symbol and a bold wordmark form the foundation of FITCO’s brand identity, communicating movement, strength and determination. A high-contrast red, black and white colour palette reinforces the brand’s energetic and performance-driven personality.',
          'The visual identity incorporates modular graphic patterns, dynamic typography and high-impact athletic photography. This flexible design system extends across gym interiors, training equipment, sportswear, branded merchandise, business stationery and outdoor advertising.',
          'The same visual language carries into fitness website, mobile application and smartwatch concepts, creating a cohesive brand experience across physical and digital touchpoints.',
        ],
      },
    ],
    blocks: [
      { type: 'full', image: fc(2, 'FITCO logo on white') },
      { type: 'full', image: fc(3, 'FITCO brand collage: app, smartwatch and athletes', 1355) },
      { type: 'full', image: fc(4, 'FITCO symbol sketches and concept exploration') },
      { type: 'full', image: fc(5, 'FITCO wordmark construction') },
      { type: 'full', image: fc(6, 'FITCO symbol construction grid') },
      { type: 'full', image: fc(7, 'FITCO logo colour variations') },
      { type: 'full', image: fc(8, 'FITCO symbol on white, red and black', 447) },
      { type: 'full', image: fc(9, 'FITCO red, black and white colour palette') },
      { type: 'full', image: fc(10, 'FITCO modular graphic pattern') },
      { type: 'full', image: fc(11, 'FITCO brand values: unity, strength, precision, energy', 685) },
      { type: 'full', image: fc(12, 'FITCO app icon on a track line') },
      { type: 'full', image: fc(13, 'FITCO gym banners and social profile') },
      { type: 'full', image: fc(14, 'Relentless: FITCO athletic photography with the symbol') },
      { type: 'full', image: fc(15, 'FITCO stationery and business cards') },
      { type: 'full', image: fc(16, 'FITCO punching bag and poster') },
      { type: 'full', image: fc(17, 'FITCO gym interior with the wordmark wall') },
      { type: 'full', image: fc(18, 'FITCO smartwatch and gym bag') },
      { type: 'full', image: fc(19, 'FITCO sportswear: patterned t-shirt and cap') },
      { type: 'full', image: fc(20, 'FITCO outdoor advertising: your progress tracked with precision') },
      { type: 'full', image: fc(21, 'FITCO business card') },
      { type: 'full', image: fc(22, 'FITCO flags: force, form, focus') },
      { type: 'full', image: fc(23, 'FITCO fitness website on a laptop') },
      { type: 'full', image: fc(24, 'FITCO mobile app concept') },
      { type: 'two-col', images: [fc(25, 'FITCO campaign posters', 1339), fc(26, 'Show up even when it’s hard: FITCO social post', 1337)] },
    ],
  },
  {
    slug: 'h04-fitness-branding',
    title: 'H04',
    category: 'Fitness & Human Performance',
    client: 'H04',
    year: '2026',
    role: 'Brand identity, environmental graphics and packaging',
    services: ['Brand Identity', 'Logo Design', 'Environmental Graphics', 'Packaging Design', 'App UI Concept'],
    tags: ['Brand Identity', 'Logo Design', 'Environmental Graphics', 'Packaging Design', 'App UI Concept'],
    featured: true,
    icon: '/work/h04/icon.png',
    card: '/work/h04/card.jpg',
    seo: {
      title: 'H04 | Fitness Branding & Performance Lab Design',
      description:
        'Explore H04’s fitness branding and visual identity, from gym signage and performance apparel to energy drink packaging and a training app concept.',
    },
    intro:
      'A technical identity for a human performance lab: an angular wordmark, a standalone H symbol and a single neon-yellow accent.',
    cover: { src: '/work/h04/01.jpg', alt: 'H04 Human Performance: a runner in motion beside the H04 wordmark' },
    story: [
      {
        heading: 'The Context',
        paragraphs: [
          'H04 is a human performance lab built around structured training and measurable progress. Its four-hours-a-week training concept puts strength, intensity and recovery into a routine that can be tracked over time.',
          'The fitness branding challenge was to make that sense of precision visible across the whole experience, from the first encounter with the brand to the training floor and the performance dashboard.',
        ],
      },
      {
        heading: 'The Solution',
        paragraphs: [
          'An angular wordmark, a standalone H symbol and SF Mono typography give H04 a technical visual identity. A grayscale palette with a single neon-yellow accent creates a consistent point of emphasis, from illuminated gym signage to the metrics highlighted in the app concept.',
          'The system scales from garment labels and membership cards to gym wayfinding, outdoor advertising and energy drink packaging. On screen, the same visual language carries into dashboard concepts for training load, readiness and recovery.',
        ],
      },
    ],
    blocks: [
      { type: 'full', image: hz(2, 'H04 poster and H symbol signage', 1400, 944) },
      { type: 'full', image: hz(3, 'H04 wordmark over a runner with the Lab app dashboard') },
      { type: 'two-col', images: [hz(4, 'H symbol construction grid', 679, 912), hz(5, 'H04 wordmark construction on a grid', 679, 912)] },
      { type: 'full', image: hz(6, 'SF Mono typography specimen') },
      { type: 'full', image: hz(7, 'H symbol on neon-yellow dumbbells') },
      { type: 'full', image: hz(8, 'H04 wordmark on an athlete’s back') },
      { type: 'full', image: hz(9, 'H04 outdoor advertising at a bus shelter') },
      { type: 'full', image: hz(10, 'H04 illuminated building signage') },
      { type: 'full', image: hz(11, 'H04 gym with a performance dashboard overlay') },
      { type: 'full', image: hz(12, 'H04 hoodie and garment label details') },
      { type: 'full', image: hz(13, 'H04 neon-yellow wayfinding sign') },
      { type: 'full', image: hz(14, 'H04 training floor with recovery analysis') },
      { type: 'full', image: hz(15, 'H04 gym bag with the H symbol') },
      { type: 'full', image: hz(16, 'H04 energy drink cans and membership cards') },
      { type: 'full', image: hz(17, 'H04 performance apparel') },
      { type: 'full', image: hz(18, 'H04 premium membership card') },
      { type: 'full', image: hz(19, 'H04 energy drink cans on a shelf') },
      { type: 'full', image: hz(20, 'Track your key metrics: H04 performance pyramid') },
      { type: 'full', image: hz(21, 'H04 outdoor advertising in an empty hall') },
      { type: 'two-col', images: [hz(22, 'H04 app concept on a phone', 679, 912), hz(23, 'H04 runner visual with the neon line', 679, 912)] },
      { type: 'two-col', images: [hz(24, 'H04 Lab app on a smartwatch', 634, 1050), hz(25, 'H04 neon-yellow performance jacket', 766, 1050)] },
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
