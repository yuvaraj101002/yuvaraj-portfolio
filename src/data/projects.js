/**
 * Featured projects.
 * `image`: put a real screenshot in src/assets and import it here.
 *   Leave null to show the designed screenshot placeholder (`visual`).
 * `visual`: which placeholder composition to draw — 'dashboard' | 'chat' | 'assistant'.
 * `tone`: card accent — 'indigo' | 'green' | 'violet'.
 * No confidential data, internal URLs or source code belongs here.
 */
export const projects = [
  {
    id: 'salesdo',
    index: '01',
    title: 'SalesDo.ai',
    category: 'CRM Platform',
    featured: true,
    tone: 'indigo',
    visual: 'dashboard',
    image: null,
    imageAlt: 'SalesDo.ai CRM dashboard showing leads, pipeline and campaign overview',
    description:
      'An all-in-one CRM platform designed to help sales professionals manage leads, customer conversations, campaigns, and business operations.',
    features: [
      'Lead Management',
      'WhatsApp Business Integration',
      'Sales Tracking',
      'Meta Ads Integration',
      'Campaign Management',
      'Quotation and Invoice Generation',
      'AI-powered Assistant',
      'Cloud Integrations',
    ],
    contributions: [
      'Frontend development using React.js.',
      'Backend API development using Node.js and Express.js.',
      'Database integrations.',
      'WhatsApp Business API integration.',
      'Azure infrastructure integration.',
      'AI and RAG application integration.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Azure'],
    link: null, // set to the public product URL if you want a "Visit" button
  },
  {
    id: 'whatsapp',
    index: '02',
    title: 'WhatsApp Business Integration',
    category: 'Integration',
    featured: false,
    tone: 'green',
    visual: 'chat',
    image: null,
    imageAlt: 'WhatsApp Business conversation view with template messages and replies',
    description:
      'An integration that enables businesses to communicate with customers through WhatsApp Business Platform.',
    features: [
      'WhatsApp Business API',
      'Webhook integration',
      'Message templates',
      'Message processing',
      'Real-time communication using Socket.IO',
      'Conversation management',
    ],
    contributions: [],
    tech: ['WhatsApp Business API', 'Node.js', 'Webhooks', 'Socket.IO'],
    link: null,
  },
  {
    id: 'ai-assistant',
    index: '03',
    title: 'AI-Powered CRM Assistant',
    category: 'AI / RAG',
    featured: false,
    tone: 'violet',
    visual: 'assistant',
    image: null,
    imageAlt: 'AI assistant prompt creating a quotation from a natural language request',
    description:
      'An AI-powered assistant integrated into a CRM application to help users perform business operations such as creating quotations and invoices using natural language.',
    features: [
      'Natural-language quotations',
      'Invoice generation',
      'Retrieval-Augmented Generation',
      'Business data grounding',
    ],
    contributions: [],
    tech: [
      'Azure AI Foundry',
      'Azure AI Search',
      'RAG',
      'Node.js',
      'Python Azure Functions',
      'Azure API Management',
    ],
    link: null,
  },
]
