export interface Project {
  id: string
  title: string
  summary: string
  description: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  /** Two CSS colors used to draw the generated cover art */
  colors: [string, string]
}

// ✏️  PLACEHOLDER projects – replace titles, text and links with your own (3–6 recommended).
export const projects: Project[] = [
  {
    id: 'nebula-dashboard',
    title: 'Nebula Dashboard',
    summary: 'Real-time analytics dashboard with live charts and role-based views.',
    description:
      'An analytics platform handling thousands of events per second. Built with a normalized Redux store, virtualized tables and WebSocket streaming. Cut time-to-insight for the ops team by 40%.',
    tech: ['React', 'TypeScript', 'Redux Toolkit', 'D3'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/nebula-dashboard',
    colors: ['#22d3ee', '#0e7490'],
  },
  {
    id: 'orbit-store',
    title: 'Orbit Store',
    summary: 'E-commerce storefront with a 3D product viewer and instant search.',
    description:
      'Headless storefront with an interactive 3D product configurator and sub-second search. Lighthouse performance score of 96 on mobile thanks to code-splitting and lazy-loaded 3D.',
    tech: ['Next.js', 'Three.js', 'R3F', 'Stripe'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/orbit-store',
    colors: ['#8b5cf6', '#4c1d95'],
  },
  {
    id: 'pulse-chat',
    title: 'Pulse Chat',
    summary: 'Encrypted team chat with offline support and optimistic updates.',
    description:
      'A progressive web app for team messaging with end-to-end encryption, offline queueing and optimistic UI. Used daily by 2,000+ people.',
    tech: ['React', 'WebSockets', 'IndexedDB', 'PWA'],
    githubUrl: 'https://github.com/example/pulse-chat',
    colors: ['#34d399', '#065f46'],
  },
  {
    id: 'shader-lab',
    title: 'Shader Lab',
    summary: 'Playground for GLSL shaders with live editing and sharing.',
    description:
      'An in-browser editor for fragment shaders with hot reload, uniform controls and shareable links. Ships as an open-source library on npm.',
    tech: ['GLSL', 'WebGL', 'TypeScript', 'Vite'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/shader-lab',
    colors: ['#f472b6', '#9d174d'],
  },
]
