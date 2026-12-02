/** `w`/`h` (intrinsic pixels) let the frame match the artwork's own ratio so nothing is cropped. */
export type Img = { src: string; alt: string; w?: number; h?: number };

export type Block =
  | { type: 'full'; image: Img }
  /** Full-page website screenshot: shown at natural ratio, centred, narrower than the page. */
  | { type: 'long'; image: Img }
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
  /** Short industry label shown under the title on cards, e.g. "Health & Wellness". */
  category?: string;
  /** Image used on project cards (grid and home). Falls back to the cover, which stays the page hero. */
  card?: string;
  /** Round brand mark used on cards. Falls back to the cover. */
  icon?: string;
  /** Case-study copy shown on the project page: headed sections of paragraphs. */
  story?: { heading: string; paragraphs: string[] }[];
  /** Skill chips shown under the story. Falls back to `services`. */
  tags?: string[];
  seo?: { title: string; description: string };
};

export type Testimonial = { quote: string; name: string; role: string };
export type FAQ = { q: string; a: string };
/** `image` is an animated GIF that plays on the right of the service card. */
export type Service = { title: string; description: string; image: string };
