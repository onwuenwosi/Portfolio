// ─────────────────────────────────────────────────────────────
//  All the text on your portfolio lives in this file.
//  Edit anything here, save, and the site updates.
//  Empty values ('' or []) are hidden on the page.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Chinweokwu Onwuenwosi',
  initials: 'CO',
  role: 'Backend-focused Full-Stack Developer',
  location: 'Warri, Nigeria',
  available: true, // shows the "Open to opportunities" badge
  headline: 'I build secure PHP back ends for healthcare software.',
  intro:
    'I build and support healthtech systems with PHP, Laravel, Livewire and CodeIgniter — RESTful APIs, secure authentication and well-tuned MySQL and PostgreSQL databases. Before writing code I spent four years as a hospital pharmacy technician, so I know the clinical workflows the software has to serve.',
  email: 'chinweokwu727@gmail.com',
  resumeUrl: '', // optional: link to your CV, e.g. a Google Drive PDF link
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/onwuenwosi' },
    { label: 'GitHub', url: 'https://github.com/onwuenwosi' },
  ],
}

export const about = [
  "I'm a full-stack developer with a backend focus at Bravo Health Limited, where I'm part of the team that develops, maintains and deploys Healthwyse and the LMS application. Day to day I build Laravel back ends, design REST APIs and third-party integrations, and tune MySQL and PostgreSQL schemas and queries — always with patient data protection and NDPR compliance in mind.",
  "I also work directly with clients: onboarding new sites, supporting go-lives, and troubleshooting incidents over WhatsApp and remote desktop until the root cause is found and fixed. Explaining technical problems in plain language is a big part of the job, and something I learned long before I became a developer.",
  "From 2021 to 2025 I was a pharmacy technician at Lily Hospitals, dispensing prescriptions, managing stock and serving patients and HMO clients. That background gives me an eye for accuracy and a real understanding of how clinical staff use software. I'm currently studying for a BSc in Computer Science at Ahmadu Bello University.",
]

export const stats = [
  { value: '2', label: 'Healthtech products I build and support' },
  { value: '4 yrs', label: 'Hands-on clinical pharmacy experience' },
  { value: '24 h', label: 'Target fix time for critical incidents' },
]

export const skills = [
  {
    group: 'Back end',
    items: ['PHP', 'Laravel', 'Livewire', 'CodeIgniter', 'RESTful APIs', 'Authentication', 'Java (working knowledge)'],
  },
  {
    group: 'Databases & front end',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'Query optimisation', 'JavaScript', 'jQuery', 'Vue.js'],
  },
  {
    group: 'Tools & support',
    items: ['Git & GitHub', 'Postman', 'VS Code', 'Root cause analysis', 'Client onboarding', 'Documentation', 'R (Tidyverse)'],
  },
]

export const experience = [
  {
    role: 'Full-Stack Developer',
    company: 'Bravo Health Limited',
    period: 'Apr 2025 — Present',
    points: [
      'Part of the team that develops, maintains and deploys Healthwyse and the LMS application.',
      'Build and maintain Laravel back ends with RESTful APIs, secure authentication and third-party integrations.',
      'Design and optimise MySQL and PostgreSQL databases through indexing, query optimisation and schema design, while protecting patient data.',
      'Follow secure coding practices aligned with NDPR and healthcare data protection standards.',
      'Take part in deployments, go-lives, client onboarding and code reviews in Agile sprints with frontend, DevOps and QA teams.',
    ],
  },
  {
    role: 'Technical Support Specialist',
    company: 'Bravo Health Limited',
    period: '',
    points: [
      'First point of contact for Healthwyse and LMS clients by phone, email and chat.',
      'Troubleshoot and resolve system failures, escalating availability-critical issues to the Lead Developer.',
      'Resolve critical issues within 24 hours and non-critical issues within 48 hours, with root cause analysis and preventive fixes.',
      'Support remote sessions via AnyDesk and UltraViewer, and document every case, fix and system change.',
    ],
  },
  {
    role: 'Pharmacy Technician',
    company: 'Lily Hospitals',
    period: 'Jun 2021 — Mar 2025',
    points: [
      'Prepared and dispensed prescriptions accurately, including extemporaneous compounding.',
      'Served patients and HMO clients daily using point-of-sale software.',
      'Ordered and stocked medications, kept the chronic medication register and monitored antibiotic use.',
    ],
  },
]

export const projects = [
  {
    title: 'Pharmacy Helper',
    tag: 'Laravel',
    description:
      'A pharmacy management app for tracking stock, medicines and day-to-day operations — shaped by my own years working in a hospital pharmacy. Built with Laravel and Blade, styled with Tailwind CSS and containerised with Docker.',
    stack: ['PHP', 'Laravel', 'Blade', 'Tailwind CSS', 'Docker'],
    live: 'https://my-pharmacy-helper.vercel.app',
    repo: 'https://github.com/onwuenwosi/my-pharmacy-helper',
    featured: true,
  },
  {
    title: 'Pharmacy Helper (Node)',
    tag: 'Node.js',
    description:
      'The same pharmacy workflow rebuilt on Node.js to compare approaches: an Express server with server-rendered EJS views and a PostgreSQL database.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'EJS', 'Tailwind CSS'],
    live: 'https://my-pharmacy-node.vercel.app',
    repo: 'https://github.com/onwuenwosi/myPharmacy-helper',
  },
  {
    title: 'myPharmacy',
    tag: 'Vue',
    description:
      'A single-page pharmacy front end in Vue 3 with Vue Router and Pinia for state, set up with unit tests in Vitest and end-to-end tests in Nightwatch.',
    stack: ['Vue 3', 'Pinia', 'Vue Router', 'Vitest'],
    live: '',
    repo: 'https://github.com/onwuenwosi/myPharmacy',
  },
]

export const education = [
  {
    title: 'BSc Computer Science',
    place: 'Ahmadu Bello University, Zaria',
    period: '2024 — Present',
  },
  {
    title: 'Certificate in Pharmacy Technician',
    place: 'Delta State College of Health Technology, Ughelli',
    period: '2017 — 2020',
  },
]

export const certifications = [
  { title: 'Master Laravel for Beginner and Intermediate', issuer: 'Udemy', year: '2024' },
  { title: 'Modern PHP: The Complete Guide — from Beginner to Advanced', issuer: 'Udemy', year: '2024' },
  { title: 'Learn Complete Front-End Web Development Course', issuer: 'Udemy', year: '2024' },
  { title: 'Databases for Data Scientists Specialization', issuer: 'Coursera', year: '2023' },
  { title: 'Google Data Analytics Professional Certificate', issuer: 'Coursera', year: '2023' },
]
