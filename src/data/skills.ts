export interface Skill {
  name: string
  /** Short label shown inside the skill chip / orbit */
  short: string
  group: 'Frontend' | '3D & Motion' | 'Tooling'
}

// ✏️  PLACEHOLDER skills – replace with your own.
export const skills: Skill[] = [
  { name: 'React', short: 'Re', group: 'Frontend' },
  { name: 'TypeScript', short: 'TS', group: 'Frontend' },
  { name: 'Redux Toolkit', short: 'Rx', group: 'Frontend' },
  { name: 'Next.js', short: 'Nx', group: 'Frontend' },
  { name: 'Tailwind CSS', short: 'Tw', group: 'Frontend' },
  { name: 'Three.js', short: '3D', group: '3D & Motion' },
  { name: 'React Three Fiber', short: 'R3F', group: '3D & Motion' },
  { name: 'GSAP', short: 'Gs', group: '3D & Motion' },
  { name: 'GLSL Shaders', short: 'Sh', group: '3D & Motion' },
  { name: 'Vite', short: 'Vt', group: 'Tooling' },
  { name: 'Testing Library', short: 'Te', group: 'Tooling' },
  { name: 'Git & CI', short: 'Gt', group: 'Tooling' },
]
