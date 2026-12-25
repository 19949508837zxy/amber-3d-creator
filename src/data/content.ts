export const CONTACT_EMAIL = 'hello@amber.studio';
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Let's build something incredible")}`;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Price', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: CONTACT_HREF },
] as const;

// The 21 original motionsites.ai GIFs (174 MB in total) were optimised into
// 420×270 animated WebP tiles (10 fps, looped, ~11.7 MB total) and uploaded with
// the site, so every marquee tile plays from the same origin with no external
// CDN dependency. motion-09 is a single-frame source, kept as a static tile.
export const MARQUEE_MOTIONS = Array.from(
  { length: 21 },
  (_, index) => `./motion/motion-${String(index + 1).padStart(2, '0')}.webp`,
);

export const ABOUT_TEXT =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

export interface Service {
  number: string;
  name: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    number: '01',
    name: '3D Modeling',
    description:
      'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    number: '02',
    name: 'Rendering',
    description:
      'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    number: '03',
    name: 'Motion Design',
    description:
      'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    number: '04',
    name: 'Branding',
    description:
      'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.',
  },
  {
    number: '05',
    name: 'Web Design',
    description:
      'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
];

export interface Project {
  number: string;
  title: string;
  category: string;
  images: {
    top: string;
    bottom: string;
    tall: string;
  };
}

export const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'Nextlevel Studio',
    category: 'Client',
    images: {
      top: './media/project-1-a.webp',
      bottom: './media/project-1-b.webp',
      tall: './media/project-1-c.webp',
    },
  },
  {
    number: '02',
    title: 'Aura Brand Identity',
    category: 'Personal',
    images: {
      top: './media/project-2-a.webp',
      bottom: './media/project-2-b.webp',
      tall: './media/project-2-c.webp',
    },
  },
  {
    number: '03',
    title: 'Solaris Digital',
    category: 'Client',
    images: {
      top: './media/project-3-a.webp',
      bottom: './media/project-3-b.webp',
      tall: './media/project-3-c.webp',
    },
  },
];
