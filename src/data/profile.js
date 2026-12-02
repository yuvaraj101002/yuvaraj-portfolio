/**
 * Central profile configuration.
 * Update the values marked TODO with your real details — every component
 * reads from here, so you never need to touch JSX to change personal info.
 */

export const profile = {
  name: 'Yuvaraj Palani',
  initials: 'YP',
  role: 'Full Stack Developer',
  experience: '4.5+ Years',
  experienceShort: '4.5+ yrs',
  company: 'Canwin Technologies',

  headline: {
    lead: 'Building digital products that',
    highlight: 'solve real problems.',
  },
  intro:
    "I'm Yuvaraj Palani, a Full Stack Developer with 4.5+ years of experience building scalable web applications, powerful backend systems, and modern user experiences.",
  focus: ['React.js', 'Node.js', 'Full Stack Development'],
  coreStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Azure'],

  // TODO: replace with your real profile photo (e.g. import from src/assets).
  // Leave null to show the styled placeholder.
  photo: null,

  // TODO: drop your resume at public/resume.pdf (same name) — the buttons link here.
  resumeUrl: '/resume.pdf',
}

export const socials = {
  // TODO: replace with your real profile URLs and email address.
  github: 'https://github.com/yuvaraj101002',
  linkedin: 'https://www.linkedin.com/in/yuvaraj-palani-88213a291',
  email: 'yuvarajtrt2000@gmail.com',
}

export const contact = {
  heading: "Have a project in mind? Let's connect.",
  description:
    "I'm always interested in discussing new opportunities, interesting projects, and challenging technical problems.",
  /**
   * Form submissions are sent to Formspree (https://formspree.io).
   * 1. Create a free form at formspree.io and copy its ID (e.g. "xayzabcd").
   * 2. Put it in a .env file at the project root:  VITE_FORMSPREE_ID=xayzabcd
   * Until it is set, the form shows a notice and offers an email fallback.
   */
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || '',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  title: 'A little about me',
  lead: "I'm a Full Stack Developer with 4.5+ years of professional experience at Canwin Technologies.",
  paragraphs: [
    'I specialize in building responsive frontend applications, developing scalable REST APIs, integrating databases, and working with cloud infrastructure.',
    'I have experience working across the complete application lifecycle, from frontend development and backend architecture to database integration and deployment.',
  ],
  current: {
    before: 'Currently, I have been working on ',
    product: 'SalesDo.ai',
    after: ', a CRM platform designed to simplify sales operations and customer relationship management.',
  },
  highlights: [
    { label: 'Frontend', value: 'React · Redux Toolkit' },
    { label: 'Backend', value: 'Node · Express · Django' },
    { label: 'Data', value: 'PostgreSQL · MongoDB' },
    { label: 'Cloud', value: 'Azure · AWS' },
  ],
}

export const services = [
  {
    icon: 'Monitor',
    title: 'Frontend Development',
    description: 'Responsive, accessible React interfaces with clean, predictable state management.',
  },
  {
    icon: 'Server',
    title: 'Backend Development',
    description: 'Scalable Node.js and Express services built around real business workflows.',
  },
  {
    icon: 'Plug',
    title: 'API Development & Integration',
    description: 'REST and GraphQL APIs, webhooks and third-party platforms like WhatsApp and Meta.',
  },
  {
    icon: 'Database',
    title: 'Database Design & Integration',
    description: 'Relational and document data models in PostgreSQL, MongoDB and Cosmos DB.',
  },
  {
    icon: 'Cloud',
    title: 'Cloud Infrastructure',
    description: 'Azure Functions, Blob Storage and API Management, alongside AWS services.',
  },
  {
    icon: 'Sparkles',
    title: 'AI Application Integration',
    description: 'RAG pipelines and AI assistants wired into everyday product workflows.',
  },
]
