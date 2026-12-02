export type Img = { src: string; alt: string };

export type Block =
  | { type: 'full'; image: Img }
  | { type: 'two-col'; images: [Img, Img] }
  | { type: 'three-col'; images: [Img, Img, Img] }
  | { type: 'video'; src: string; poster?: string }
  | { type: 'text'; heading?: string; body: string }
  | { type: 'quote'; quote: string; author: string }
  | { type: 'color-palette'; colors: { name: string; hex: string }[] }
  | { type: 'mockup-on-color'; color: string; image: Img };

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  role: string;
  services: string[];
  cover: { src: string; alt: string; video?: string };
  intro: string;
  blocks: Block[];
  featured: boolean;
};

export type Testimonial = { quote: string; name: string; role: string; avatar: string };
export type FAQ = { q: string; a: string };
export type Service = { title: string; description: string; image: string };
