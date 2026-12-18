export interface Experience {
  company: string
  role: string
  period: string
  impact: string
}

// ✏️  PLACEHOLDER experience – newest first.
export const experience: Experience[] = [
  {
    company: 'Freelance',
    role: 'FullStack Developer',
    period: '2023 – 2025',
    impact: 'Worked on various freelance projects, developing responsive web applications using modern frontend and backend technologies. Collaborated with clients to understand their requirements and deliver high-quality solutions. Implemented best practices for performance optimization and accessibility.',
  },
  {
    company: 'ANMsoft Technologies Pvt. Ltd.',
    role: 'Frontend Developer',
    period: '2025 – Present',
    impact: 'Developed and maintained responsive web applications using React and TypeScript, ensuring cross-browser compatibility and optimal performance. Collaborated with UX/UI designers to implement user-friendly interfaces and enhance user experience. Implemented state management solutions and optimized application performance through code splitting and lazy loading techniques.',
  }
]
