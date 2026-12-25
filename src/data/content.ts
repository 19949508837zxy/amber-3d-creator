export const CONTACT_EMAIL = 'hello@amber.studio';
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Let's build something incredible")}`;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Price', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: CONTACT_HREF },
] as const;

const GIF_BASE =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';

export const MARQUEE_GIFS = [
  '1b8ef690-efca-480f-8ee9-e957ee765c45.gif',
  'ddfb9ec7-bcd9-4e67-b2a6-d96133675e32.gif',
  '3f1e89dc-a66c-4eb6-a1d6-5038d1a82350.gif',
  'afa48aac-ccf0-48dd-8f26-7a56b26c4d21.gif',
  '89d97acf-a51b-4410-ae45-1bec4ecfc502.gif',
  '9473cb17-0074-4f84-b65c-3e8d04588f64.gif',
  '7d852a75-118b-4abb-acd0-36547b48b98d.gif',
  '63502f6d-f6e7-4223-8990-c30338b84a6f.gif',
  '13299bdf-dcf0-4c24-b804-07e22d112d53.gif',
  '882b7a26-d261-448f-81ec-323e323bd0fd.gif',
  '12ef846b-927b-4abc-86b9-87ad25f3d2ad.gif',
  'e012294b-de34-4222-9ef0-56d42bbf36cf.gif',
  '535c2658-44f0-4dd0-964a-9984d1d79e74.gif',
  '107c1aad-e4bb-4342-bb3e-660fefdf3431.gif',
  '75d3d025-0eec-493a-bd12-c34594d354a8.gif',
  '6aae6196-87e4-4189-85d0-cd495e3f0646.gif',
  'f65f7fc1-2c38-4509-b139-9f4c33d73a1c.gif',
  'dbfa6ae6-88a1-43b2-bddd-eb28bba381fb.gif',
  '179d3b2f-79ad-4b49-9a97-3f7afd313ee4.gif',
  '6394135c-baa5-4a93-9831-0d0ae16bc3c0.gif',
  'e39f85d8-8eaf-42cc-92e4-96a670223fb0.gif',
].map((file) => `${GIF_BASE}${file}`);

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
