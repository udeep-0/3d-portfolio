// ─── PORTFOLIO DATA ─────────────────────────────────────────────────────────
// Edit this file to personalize your portfolio content.

export const about = {
  name: 'Alex Chen',
  role: 'Full-Stack Developer & Creative Coder',
  avatar: null, // URL to profile pic, or null for placeholder
  bio: `I build immersive digital experiences at the intersection of engineering and design. 
  Passionate about 3D web, game development, and crafting products that genuinely delight people.`,
  location: 'San Francisco, CA',
  yearsExp: 5,
  links: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://twitter.com/yourusername',
    email: 'hello@alexchen.dev',
  },
}

export const projects = [
  {
    id: 1,
    title: 'PixelVault',
    description: 'An NFT marketplace built for indie pixel artists. Features real-time bidding, wallet integration, and a community gallery.',
    image: null,
    tags: ['React', 'Node.js', 'Solidity', 'IPFS', 'WebSocket'],
    github: 'https://github.com/yourusername/pixelvault',
    live: 'https://pixelvault.demo',
    year: 2024,
    featured: true,
  },
  {
    id: 2,
    title: 'Cascade AI',
    description: 'LLM-powered code review tool that integrates directly into GitHub PRs. Reduced review time by 40% in beta testing.',
    image: null,
    tags: ['Python', 'FastAPI', 'OpenAI', 'GitHub API', 'Docker'],
    github: 'https://github.com/yourusername/cascade-ai',
    live: 'https://cascade.demo',
    year: 2024,
    featured: true,
  },
  {
    id: 3,
    title: 'Echosphere',
    description: 'Multiplayer ambient music creation platform. Users collaboratively build soundscapes in real-time.',
    image: null,
    tags: ['Next.js', 'Tone.js', 'Socket.io', 'Supabase'],
    github: 'https://github.com/yourusername/echosphere',
    live: 'https://echosphere.demo',
    year: 2023,
    featured: false,
  },
  {
    id: 4,
    title: 'RuneDB',
    description: 'High-performance game analytics platform processing 1M+ events/day with sub-100ms query response times.',
    image: null,
    tags: ['Go', 'PostgreSQL', 'Redis', 'Grafana', 'K8s'],
    github: 'https://github.com/yourusername/runedb',
    live: null,
    year: 2023,
    featured: false,
  },
]

export const skills = {
  'Frontend': [
    { name: 'React', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'Three.js / WebGL', level: 85 },
    { name: 'Next.js', level: 88 },
    { name: 'TailwindCSS', level: 95 },
  ],
  'Backend': [
    { name: 'Node.js', level: 88 },
    { name: 'Python', level: 82 },
    { name: 'Go', level: 70 },
    { name: 'PostgreSQL', level: 85 },
    { name: 'Redis', level: 78 },
  ],
  'Tools & DevOps': [
    { name: 'Docker', level: 80 },
    { name: 'AWS / GCP', level: 75 },
    { name: 'Git / GitHub', level: 95 },
    { name: 'CI/CD', level: 80 },
    { name: 'Linux', level: 85 },
  ],
  'Creative': [
    { name: 'WebGL / Shaders', level: 75 },
    { name: 'Blender', level: 60 },
    { name: 'Figma', level: 78 },
    { name: 'Game Dev (Unity)', level: 65 },
  ],
}

export const resumeUrl = '/assets/resume.pdf'

export const contact = {
  email: 'hello@alexchen.dev',
  availability: 'Open to freelance & full-time roles',
}
