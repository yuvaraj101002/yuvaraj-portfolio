import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiRedux,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiDjango,
  SiPostgresql,
  SiMongodb,
  SiGraphql,
  SiHasura,
  SiWhatsapp,
  SiGit,
  SiGitlab,
  SiPostman,
  SiPm2,
} from 'react-icons/si'
import { TbBrandAzure, TbBrandAws, TbApi, TbCloudUpload, TbBolt, TbGitBranch, TbDatabase } from 'react-icons/tb'

/**
 * Skill categories rendered as a bento grid.
 * `span: 2` makes a card twice as wide on large screens.
 * `lucide` is the category header icon name from lucide-react.
 * `tone` picks the category tint (indigo | blue | green | violet | neutral).
 */
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    lucide: 'Monitor',
    tone: 'indigo',
    span: 2,
    skills: [
      { name: 'React.js', icon: SiReact },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
      { name: 'Redux Toolkit', icon: SiRedux },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    lucide: 'Server',
    tone: 'blue',
    span: 1,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'Python', icon: SiPython },
      { name: 'Django', icon: SiDjango },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    lucide: 'Database',
    tone: 'green',
    span: 1,
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Cosmos DB', icon: TbDatabase },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    lucide: 'Cloud',
    tone: 'blue',
    span: 2,
    skills: [
      { name: 'Microsoft Azure', icon: TbBrandAzure },
      { name: 'AWS', icon: TbBrandAws },
      { name: 'Azure Blob Storage', icon: TbCloudUpload },
      { name: 'Azure Functions', icon: TbBolt },
      { name: 'Azure API Management', icon: TbApi },
    ],
  },
  {
    id: 'api',
    title: 'API & Integration',
    lucide: 'Plug',
    tone: 'violet',
    span: 1,
    skills: [
      { name: 'REST APIs', icon: TbApi },
      { name: 'GraphQL', icon: SiGraphql },
      { name: 'Hasura', icon: SiHasura },
      { name: 'WhatsApp Business API', icon: SiWhatsapp },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    lucide: 'Wrench',
    tone: 'neutral',
    span: 'full',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitLab', icon: SiGitlab },
      { name: 'Postman', icon: SiPostman },
      { name: 'PM2', icon: SiPm2 },
      { name: 'Version control', icon: TbGitBranch },
    ],
  },
]
