export const site = {
  name: 'Abbas Ali',
  wordmark: 'ABBAS ALI',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  email: 'hello@abbasali.design', // placeholder
  tagline: 'Designs that stick.',
  description:
    'Abbas Ali is a designer crafting logos, brand identities, graphics, websites and apps.',
  since: '2018', // placeholder
  location: 'Karachi, PK', // from Behance profile
  timeZone: 'Asia/Karachi', // placeholder
  socials: [
    { label: 'Behance', href: 'https://www.behance.net/abbasahmed16' },
    { label: 'Dribbble', href: 'https://dribbble.com/' },
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
  ],
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
  ],
  about: {
    statement:
      'I design logos, brands, graphics, websites and apps that people remember. Bold ideas, sharp craft and a lot of care for the details nobody else notices.',
    bio: [
      'Placeholder bio. Abbas is a multidisciplinary designer who loves turning loose ideas into loud, memorable visuals.',
      'Replace this copy with the real story: where you started, what you care about and how you work with clients.',
    ],
    timeline: [
      { year: '2018', title: 'Started freelancing', body: 'First logos and brand projects for local businesses.' },
      { year: '2020', title: 'Moved into web and app', body: 'Expanded into product and interface design.' },
      { year: '2023', title: 'Studio clients', body: 'Working with startups and agencies worldwide.' },
      { year: '2025', title: 'Today', body: 'Taking on a select few projects each quarter.' },
    ],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'After Effects', 'Webflow', 'Next.js'],
    clients: ['Logofolio', 'IT Company', 'Bubble Tea', 'Fitness Brand', 'Music Brand', 'Real Estate'],
    awards: ['Placeholder: add awards or features', 'Placeholder: add awards or features'],
  },
};
