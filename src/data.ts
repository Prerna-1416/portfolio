// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to change what the portfolio says.
// Everything below comes from the GitHub profile and repo READMEs.
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`
// ─────────────────────────────────────────────────────────────
export const PROFILE = {
  name: 'Prerna',
  role: 'AI/ML & Full-Stack Developer',
  tagline: 'Exploring AI, accessible products & real-world impact.',
  github: 'https://github.com/Prerna-1416',
  linkedin: 'https://www.linkedin.com/in/prerna-pundir-b6ab8432a',
  email: '', // TODO: add your email, e.g. 'you@example.com' (shows a mail button when set)
  photo: publicAsset('images/prerna.jpg'), // drop your photo here (public/images/prerna.jpg)
}

export const FILTERS = ['All work', 'AI & ML', 'FinTech', 'AgriTech', 'Product'] as const
export type Filter = (typeof FILTERS)[number]

export type Project = {
  title: string
  kicker: string
  category: string
  role: string
  description: string
  tags: string[]
  features: string[]
  filters: Filter[]
  repo?: string
  live?: string
  image?: string // real screenshot in /public/images; if empty project artwork is used
  imageAlt?: string
  /** CSS object-position for the preview crop (defaults to top center). */
  imagePosition?: string
  /** Project-specific generated cover used when there is no screenshot. */
  art?: 'leaf' | 'signal' | 'wave'
  accent: string
}

export const PROJECTS: Project[] = [
  {
    title: 'CaneGuard AI',
    kicker: 'AgriTech · Deep Learning',
    category: 'AgriTech',
    role: 'ML Engineer',
    description:
      'Sugarcane leaf disease detection with an EfficientNetB0 model, Grad-CAM explanations and treatment recommendation cards.',
    tags: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB0', 'OpenCV'],
    features: [
      'Classifies 5 categories: Healthy, Mosaic, Red Rot, Rust, Yellow Leaf',
      'Transfer learning with image preprocessing',
      'Grad-CAM heat-maps and treatment cards',
    ],
    filters: ['AI & ML', 'AgriTech'],
    repo: 'https://github.com/Prerna-1416/sugarcane_AI',
    image: publicAsset('images/caneguard.jpg'),
    imageAlt: 'CaneGuard AI landing page with a farmer, tractor and sugarcane field',
    imagePosition: '14% top',
    accent: '#3e7a52',
  },
  {
    title: 'Spurti',
    kicker: 'EdTech · Student Engagement',
    category: 'EdTech',
    role: 'Product Developer',
    description:
      'A Student Self-Motivation Engine that surfaces engagement signals early, before marks or completion status show a learner has drifted.',
    tags: ['Node.js', 'JavaScript', 'Analytics'],
    features: [
      'Built for large cohorts where disengagement is noticed late',
      'Continuous motivation signals instead of end-of-course grades',
    ],
    filters: ['Product'],
    repo: 'https://github.com/Prerna-1416/spurti',
    image: publicAsset('images/spurti.jpg'),
    imageAlt: 'Spurti dashboard with weekly points, answering streak, badges and top helpers',
    accent: '#6d5bd0',
  },
  {
    title: 'Suryakavach',
    kicker: 'Space Tech · SIH 2026',
    category: 'Space Tech',
    role: 'AI & Full-Stack Developer',
    description:
      "India's solar-flare early-warning prototype: detection, 5–40 minute C/M-class flare forecasting and operator impact levels from Aditya-L1 data.",
    tags: ['FastAPI', 'TypeScript', 'Docker', 'Vercel'],
    features: [
      'Detection, forecasting and impact engines',
      'Reproducible offline replay',
      'Calm light-theme mission-operations console',
    ],
    filters: ['AI & ML'],
    repo: 'https://github.com/Prerna-1416/suryakavach',
    image: publicAsset('images/suryakavach.jpg'),
    imageAlt: 'Suryakavach mission-operations console showing live solar telemetry',
    live: 'https://suryakavach.vercel.app/',
    accent: '#c07a38',
  },
  {
    title: 'VeriFin AI',
    kicker: 'FinTech · SEBI Hackathon 2026',
    category: 'FinTech',
    role: 'Frontend & AI Developer',
    description:
      'AI-powered fraud detection for investors: spots scams, phishing and fraudulent communications before they cost money.',
    tags: ['Next.js', 'FastAPI', 'Turborepo', 'pnpm', 'Python'],
    features: [
      'Four portals: Public, Investor, Institution and Admin',
      'Dedicated Python AI detection service',
    ],
    filters: ['AI & ML', 'FinTech'],
    repo: 'https://github.com/Prerna-1416/Verifin_AI',
    image: publicAsset('images/verifin.jpg'),
    imageAlt: 'VeriFin AI landing page with a threat-scan result panel',
    accent: '#55729e',
  },
  {
    title: 'FlowZint',
    kicker: 'FinTech · Hack The Matrix',
    category: 'FinTech',
    role: 'Full-Stack Developer',
    description:
      'An AI customer-support copilot: RAG chatbot, auto-ticketing, sentiment drift, churn prediction and live clustering.',
    tags: ['React', 'FastAPI', 'Groq', 'Supabase'],
    features: ['RAG chatbot with pgvector', 'Auto-ticketing and churn prediction'],
    filters: ['AI & ML', 'FinTech'],
    repo: 'https://github.com/Prerna-1416/FlowZint-Ai-Support-Bot-',
    image: publicAsset('images/flowzint.jpg'),
    imageAlt: 'FlowZint AI customer-support dashboard',
    accent: '#8b5a78',
  },
  {
    title: 'Kisan Saathi',
    kicker: 'AgriTech · Accessibility',
    category: 'AgriTech',
    role: 'Frontend Developer',
    description:
      'A one-stop platform that gives farmers essential farming information in a simple, accessible place.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    features: ['Crop and soil-care guidance', 'Designed to make farming easier'],
    filters: ['AgriTech', 'Product'],
    repo: 'https://github.com/Prerna-1416/Kisan-Saathi-Platform',
    image: publicAsset('images/kisan-saathi.jpg'),
    imageAlt: 'Kisan Saathi visual of a farmer using the platform in a field',
    accent: '#7d9440',
  },
  {
    title: 'KitchenGPT',
    kicker: 'Voice AI · NLP',
    category: 'Voice AI',
    role: 'AI Developer',
    description:
      'An AI kitchen assistant that answers recipe, technique, ingredient-substitute, safety and nutrition questions using NLP, speech-to-text and text-to-speech.',
    tags: ['JavaScript', 'Node.js', 'Python', 'NLP'],
    features: ['Speech-to-text and text-to-speech', 'Recipes, substitutes and nutrition'],
    filters: ['AI & ML', 'Product'],
    repo: 'https://github.com/Prerna-1416/KitchenGPT',
    image: publicAsset('images/kitchengpt.jpg'),
    imageAlt: 'KitchenGPT landing page with an AI recipe generation hero',
    accent: '#4c7fd6',
  },
]

/** Short list shown in the scrolling strip under the hero. */
export const MARQUEE_SKILLS = [
  'Python',
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'FastAPI',
  'TensorFlow',
  'OpenCV',
  'Docker',
  'Supabase',
]

export const SKILLS: { name: string; mono: string; note: string }[] = [
  { name: 'JavaScript', mono: 'JS', note: 'Front-end and Node.js work across Kisan Saathi, KitchenGPT and Spurti.' },
  { name: 'TypeScript', mono: 'TS', note: 'Typed code in Suryakavach and VeriFin AI.' },
  { name: 'HTML', mono: 'H5', note: 'Semantic, accessible pages.' },
  { name: 'CSS', mono: 'C3', note: 'Responsive layouts and polished interfaces.' },
  { name: 'Python', mono: 'Py', note: 'ML pipelines and AI services.' },
  { name: 'React', mono: 'Re', note: 'Component-driven UIs, including FlowZint.' },
  { name: 'Next.js', mono: 'Nx', note: 'The VeriFin AI web app.' },
  { name: 'Node.js', mono: 'No', note: 'Servers for Spurti and KitchenGPT.' },
  { name: 'FastAPI', mono: 'FA', note: 'Backends for FlowZint, VeriFin AI and Suryakavach.' },
  { name: 'TensorFlow', mono: 'TF', note: 'Training the CaneGuard AI classifier.' },
  { name: 'Keras', mono: 'Ke', note: 'Transfer learning with EfficientNetB0.' },
  { name: 'OpenCV', mono: 'CV', note: 'Image preprocessing for leaf photos.' },
  { name: 'NumPy', mono: 'Np', note: 'Numerical work in ML pipelines.' },
  { name: 'Matplotlib', mono: 'Mp', note: 'Model evaluation plots.' },
  { name: 'Jupyter', mono: 'Jp', note: 'Experiments and notebooks.' },
  { name: 'Git', mono: 'Gt', note: 'Version control.' },
  { name: 'GitHub', mono: 'GH', note: 'Pull Shark achievement holder.' },
  { name: 'Docker', mono: 'Dk', note: 'Containerised services in Suryakavach and VeriFin AI.' },
  { name: 'Supabase', mono: 'Sb', note: 'pgvector storage for FlowZint.' },
  { name: 'Groq', mono: 'Gq', note: 'LLM inference for FlowZint.' },
  { name: 'Turborepo', mono: 'Tr', note: 'Monorepo tooling in VeriFin AI.' },
  { name: 'pnpm', mono: 'pn', note: 'Workspace package management.' },
  { name: 'Vercel', mono: 'Vc', note: 'Deploys for Suryakavach and FlowZint.' },
  { name: 'Grad-CAM', mono: 'GC', note: 'Explaining CaneGuard AI predictions.' },
]

export const MILESTONES = [
  { year: '2026', title: 'SEBI Hackathon', text: 'Built VeriFin AI, an AI fraud-detection platform for investors.' },
  { year: '2026', title: 'Smart India Hackathon (SIH26209)', text: 'Built Suryakavach, a solar-flare early-warning prototype for Space Technology.' },
  { year: '2026', title: 'Hack The Matrix · FinTech Track', text: 'Built FlowZint, an AI customer-support copilot.' },
  { year: 'GitHub', title: 'Pull Shark', text: 'Earned the Pull Shark achievement on GitHub.' },
]
