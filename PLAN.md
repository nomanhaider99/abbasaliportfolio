# PLAN.md — Abbas Ali Portfolio

## 1. Goal
Build a bold, creative, **work-first** portfolio for **Abbas Ali**, a designer working on logos, graphic design, web design and app design. The site must feel like a studio showcase, not a template portfolio. The work is the hero; text supports it.

Inspiration for layout rhythm only: https://two26.studio (big type, loud sections, everything animated). Do **not** copy its look, illustrations, copy or colors.

There is **no logo**. Use a typographic wordmark: `ABBAS ALI` (or `abbas ali.` in lowercase), set in the display font.

## 2. Tech stack
- **Next.js 15 (App Router) + TypeScript** (strict mode)
- **Tailwind CSS** for styling (theme tokens below)
- **GSAP + ScrollTrigger** for scroll animations, **Lenis** for smooth scrolling
- **Framer Motion** for page transitions, the menu, and form step transitions
- **React Hook Form + Zod** for the contact form
- **Resend** (via a Next.js Route Handler) to send form submissions by email
- `next/image` for every image, `next/font` for fonts
- Deploy on **Vercel**
- Content lives in typed local files (`/content/projects.ts`, etc.) so it can move to a CMS later

## 3. Brand system
### Colors (strictly two-tone)
| Token | Hex | Use |
|---|---|---|
| `cream` | `#FFFFFF` | All backgrounds (white; token name kept from the original palette) |
| `blueberry` | `#FC3F1A` | Primary: text, shapes, borders, buttons, everything else (token name kept) |

Rules:
- Only these two colors. Opacity tints are allowed (for example `blueberry/10` for subtle fills and `blueberry/60` for secondary text). No other hues.
- Create rhythm by **inverting** sections: some sections are blueberry backgrounds with cream text. The footer and the contact CTA are inverted.
- Selection color, focus rings, cursor and scrollbar all use the same two colors.
- Project images are the only full-color content on the site, which makes the work pop.

### Typography
- Display: **Clash Display** or **Cabinet Grotesk** (Fontshare, self-hosted), uppercase, huge sizes (`clamp(3rem, 12vw, 14rem)`), tight leading
- Body: **Satoshi** or **Inter**
- Accent text: a small mono font (**JetBrains Mono**) for labels such as `(01)`, `2025` or `BRANDING`

### Visual language
- Big rounded pill buttons, thick 2px blueberry outlines, marquees, sticker-style rotated badges ("Available for work", "Since 20XX")
- A custom cursor: a blueberry circle that grows and shows "VIEW" over project cards
- Subtle film-grain noise overlay on cream backgrounds

## 4. Site map
```
/                 Home (all compulsory sections)
/work             All projects (index)
/work/[slug]      Project inner page (case study)
/about            About page
/contact          Contact page (multi-step form + email + socials)
```
Navigation: `Work`, `About`, and a pill button **`Let's Talk`** that links to `/contact`. On mobile, a full-screen animated menu.

## 5. Home page sections (in order)
Every section is animated on scroll.

1. **Hero**
   - Huge kinetic headline, for example `ABBAS ALI` / `DESIGNS THAT STICK.` Letters animate in with a staggered split-text reveal.
   - Floating project thumbnails that drift and react to the mouse (parallax), plus rotating sticker badges.
   - An infinite marquee strip at the bottom: `LOGOS ✦ BRANDING ✦ GRAPHICS ✦ WEB ✦ APPS ✦`
2. **About (short)**
   - One big statement paragraph. Words change from `blueberry/20` to full blueberry as you scroll (scroll-scrubbed word reveal).
   - Link to `/about`.
3. **Selected Work** (the main event)
   - Large, bold project cards. No category filters or tabs. Show the work project by project.
   - Layout: alternating big cards (full width, then two columns), each with cover image or video, project name, year, and short tags.
   - Hover: image scales and the cursor says "VIEW". Cards reveal with clip-path on scroll.
   - Click: opens `/work/[slug]` with a shared-element style transition (the cover expands into the inner page hero).
   - "All work" button links to `/work`.
4. **Services**
   - A list of four large rows: Logo & Brand Identity, Graphic Design, Web Design, App Design.
   - On hover or scroll, each row expands with a short description and an image preview that follows the cursor.
   - Optionally, an animated SVG line path (drawn on scroll) connects the services.
5. **Testimonials**
   - An inverted (blueberry) section. Big quote cards in a draggable carousel or a stacked deck you can swipe, with client name, role and photo.
6. **FAQs**
   - An accordion with smooth height animation and a plus icon that rotates to an X.
   - 6 to 8 questions (placeholder copy).
7. **Contact CTA**
   - A huge `LET'S TALK` headline with a magnetic button linking to `/contact`, plus email and social links.
8. **Footer**
   - Inverted. A giant `ABBAS ALI` wordmark that fills the width and reveals from below on scroll. Nav links, socials, a back-to-top button, copyright and local time.

## 6. Inner pages
### `/work`
- A big `WORK` title and a count, for example `(12)`.
- A grid or list of all projects (no categories). Toggle between **Grid** and **List** views; list view shows a hover image preview.

### `/work/[slug]` — project page
- Hero: full-bleed cover, project title in huge type, and meta (client, year, role, services).
- A short intro or challenge paragraph.
- **Gallery of all the work**: a flexible block system so each project can mix layouts:
  `full` image, `two-col`, `three-col`, `video`, `text`, `quote`, `color-palette`, `mockup-on-color`.
- Images reveal and parallax on scroll.
- Next project: a big link at the bottom that previews the next cover on hover.
- Generate with `generateStaticParams`, and set per-project metadata and OG image.

### `/about`
- A large portrait with a hover or tilt effect, a bio told in big statements, a scroll-revealed timeline or experience, tools, clients or brands marquee, awards or features, and the Services list repeated.
- Ends with the Contact CTA.

### `/contact`
- Split layout: on the left, a big `LET'S TALK` title, email (click to copy, with a toast), and social links (Behance, Dribbble, Instagram, LinkedIn). On the right, the multi-step form.
- **Multi-step form** (Framer Motion slide transitions, progress bar, back and next buttons, keyboard friendly):
  1. Name and email
  2. What do you need? Selectable chips: Logo, Branding, Graphic Design, Web Design, App Design, Other (multi-select)
  3. Budget range chips and timeline
  4. Project details (textarea), plus an optional file or link
  5. Review, then submit
- Validate each step with Zod. Submit to `/api/contact`, which sends email through Resend (`RESEND_API_KEY`, `CONTACT_TO_EMAIL` env vars). Add a honeypot field and basic rate limiting.
- An animated success state, such as a thank-you message with a confetti burst in the two brand colors.

## 7. Content model (`/content`)
```ts
type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  services: string[];      // shown as small tags, not as filters
  cover: { src: string; alt: string; video?: string };
  intro: string;
  blocks: Block[];         // gallery blocks, see the inner page
  featured: boolean;       // shown on the home page
};
type Testimonial = { quote: string; name: string; role: string; avatar: string };
type FAQ = { q: string; a: string };
type Service = { title: string; description: string; image: string };
```
Use 6 placeholder projects with placeholder images (in `/public/work/...`) so Abbas can swap in real work.

## 8. Animation and motion guidelines
- Smooth scroll with Lenis, synced to GSAP ScrollTrigger.
- A page-transition curtain (a blueberry panel wipes across with the page name) between routes.
- A preloader on first visit: the counter goes from 0 to 100 and the wordmark animates in (under 1.5 seconds and skippable).
- Text effects: split-text line and character reveals, plus a scroll-scrubbed word highlight.
- Magnetic buttons and a custom cursor (disabled on touch devices).
- Respect `prefers-reduced-motion`: turn off parallax, scrubbing and the preloader, and keep simple fades.
- Keep it at 60fps: animate only `transform` and `opacity`, and clean up ScrollTriggers on unmount.

## 9. Folder structure
```
app/
  layout.tsx, page.tsx
  work/page.tsx, work/[slug]/page.tsx
  about/page.tsx, contact/page.tsx
  api/contact/route.ts
components/
  layout/ (Header, MobileMenu, Footer, PageTransition, Preloader, Cursor, SmoothScroll)
  home/ (Hero, AboutIntro, SelectedWork, Services, Testimonials, FAQ, ContactCTA)
  work/ (ProjectCard, ProjectBlocks, NextProject)
  contact/ (MultiStepForm, steps/*)
  ui/ (Button, MagneticButton, Marquee, SplitText, Badge, Accordion)
content/ (projects.ts, testimonials.ts, faqs.ts, services.ts, site.ts)
lib/ (gsap.ts, utils.ts, validations.ts)
public/work/...
```

## 10. Quality bar
- Fully responsive from 360px to 2560px. The mobile layout should be designed for mobile, not just stacked.
- Lighthouse 90+ on performance, accessibility, best practices and SEO.
- Semantic HTML, keyboard navigation, visible focus states, and alt text on all images.
- SEO: metadata per page, OG images, `sitemap.ts`, `robots.ts`, and JSON-LD for a Person.
- ESLint and Prettier, with no TypeScript errors. `npm run build` must pass.

## 11. Build order
1. Set up Next.js, TypeScript, Tailwind tokens, fonts, Lenis and GSAP.
2. Build the layout: header with `Let's Talk`, mobile menu, footer, cursor, page transitions.
3. Build the home page sections one by one, each with its animation.
4. Build the content files with placeholder data.
5. Build the `/work` index and the `/work/[slug]` block renderer.
6. Build `/about`.
7. Build `/contact` with the multi-step form and the Resend API route.
8. Add the preloader, reduced-motion support, and an SEO pass.
9. Polish responsive layouts and performance, then deploy to Vercel.
