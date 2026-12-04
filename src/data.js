// ─────────────────────────────────────────────────────────────
//  All the text on your portfolio lives in this file.
//  Edit anything here, save, and the site updates.
//  Lines marked  TODO  are placeholders for you to fill in.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Chinweokwu Onwuenwosi',
  initials: 'CO',
  role: 'Full-Stack Web Developer',
  location: '', // TODO: your city, e.g. "Lagos, Nigeria"
  available: true, // shows the "Open to opportunities" badge
  headline: 'I build practical web apps that make everyday work simpler.',
  intro:
    'I work across the stack — from Laravel and Node.js back ends with PostgreSQL to Vue and React front ends — with a soft spot for healthcare and pharmacy tools that real people rely on every day.',
  email: '', // TODO: add your email to show the "Email me" button, e.g. 'you@example.com'
  resumeUrl: '', // TODO: link to your CV (e.g. a Google Drive PDF link)
  socials: [
    { label: 'GitHub', url: 'https://github.com/onwuenwosi' },
    // TODO: uncomment and fill in
    // { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-handle' },
    // { label: 'X', url: 'https://x.com/your-handle' },
  ],
}

export const about = [
  "I'm a full-stack developer who enjoys turning messy, manual processes into clean, reliable software. Most of my recent work lives in healthcare — especially pharmacy workflows like inventory, dispensing and record-keeping — where getting the details right really matters.",
  "I'm comfortable owning a feature end to end: modelling the data, building the API, and shipping a front end people actually like using. I care about readable code, sensible defaults and interfaces that don't need a manual.",
]

export const stats = [
  { value: '4+', label: 'Frameworks shipped with' }, // TODO: adjust
  { value: '3', label: 'Pharmacy apps built' },
  { value: '2', label: 'Live deployments' },
]

export const skills = [
  {
    group: 'Front end',
    items: ['JavaScript', 'React', 'Vue 3', 'Pinia', 'Tailwind CSS', 'HTML & CSS'],
  },
  {
    group: 'Back end',
    items: ['PHP', 'Laravel', 'Node.js', 'Express', 'REST APIs', 'Blade / EJS'],
  },
  {
    group: 'Data & tooling',
    items: ['PostgreSQL', 'MySQL', 'Docker', 'Git & GitHub', 'Vite', 'Vercel'],
  },
]

export const projects = [
  {
    title: 'Pharmacy Helper',
    tag: 'Laravel',
    description:
      'A pharmacy management app for tracking stock, medicines and day-to-day operations, built with Laravel and Blade and styled with Tailwind CSS. Containerised with Docker.',
    stack: ['PHP', 'Laravel', 'Blade', 'Tailwind CSS', 'Docker'],
    live: 'https://my-pharmacy-helper.vercel.app',
    repo: 'https://github.com/onwuenwosi/my-pharmacy-helper',
    featured: true,
  },
  {
    title: 'Pharmacy Helper (Node)',
    tag: 'Node.js',
    description:
      'The same pharmacy workflow rebuilt on Node.js — an Express server with server-rendered EJS views, a PostgreSQL database and a Flowbite + Tailwind interface.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'EJS', 'Tailwind CSS'],
    live: 'https://my-pharmacy-node.vercel.app',
    repo: 'https://github.com/onwuenwosi/myPharmacy-helper',
  },
  {
    title: 'myPharmacy',
    tag: 'Vue',
    description:
      'A single-page pharmacy front end in Vue 3 with Vue Router and Pinia for state, set up with unit tests in Vitest and end-to-end tests in Nightwatch.',
    stack: ['Vue 3', 'Pinia', 'Vue Router', 'Vitest', 'Nightwatch'],
    live: '',
    repo: 'https://github.com/onwuenwosi/myPharmacy',
  },
  {
    title: 'This portfolio',
    tag: 'React',
    description:
      'The site you are looking at: React and Vite, no UI library, light and dark themes, deployed to GitHub Pages automatically on every push with GitHub Actions.',
    stack: ['React', 'Vite', 'CSS', 'GitHub Actions'],
    live: '',
    repo: 'https://github.com/onwuenwosi/Portfolio',
  },
]

// TODO: add your real roles here, newest first.
// The Experience section stays hidden until this list has at least one entry.
// Example:
//   {
//     role: 'Full-Stack Developer',
//     company: 'Company name',
//     period: '2024 — Present',
//     points: [
//       'What you built or improved, ideally with a result.',
//       'The technologies you used and what you owned.',
//     ],
//   },
export const experience = []
