export type TechId = 'laravel' | 'wordpress' | 'codeigniter' | 'react' | 'nodejs' | 'local-llm'

export interface TechExpertiseItem {
  id: TechId
  name: string
  category: string
  description: string
  accentColor: string
}

export const techExpertise: TechExpertiseItem[] = [
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Backend Development',
    description:
      'Architecting structured MVC backends, RESTful APIs, authentication flows, and maintainable server-side business logic.',
    accentColor: '#ff2d20',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    category: 'CMS & Custom Web',
    description:
      'Developing custom themes, tailored plugin integrations, and content-managed websites built for real-world clients.',
    accentColor: '#38bdf8',
  },
  {
    id: 'codeigniter',
    name: 'CodeIgniter',
    category: 'Backend Development',
    description:
      'Building fast, lightweight PHP MVC web applications with clean routing, database abstraction, and rapid delivery.',
    accentColor: '#f97316',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend Development',
    description:
      'Crafting modular, interactive user interfaces with reusable components, hooks, and responsive state-driven views.',
    accentColor: '#22d3ee',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend & APIs',
    description:
      'Engineering asynchronous event-driven APIs, middleware pipelines, and scalable server runtimes for modern web apps.',
    accentColor: '#4ade80',
  },
  {
    id: 'local-llm',
    name: 'Local LLM',
    category: 'AI & Custom Models',
    description:
      'Building and experimenting with custom AI models, local inference pipelines, and privacy-first LLM integrations.',
    accentColor: '#facc15',
  },
]
