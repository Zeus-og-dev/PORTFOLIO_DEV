export interface Experience {
  company: string
  role: string
  period: string
  impact: string
}

// ✏️  PLACEHOLDER experience – newest first.
export const experience: Experience[] = [
  {
    company: 'Acme Labs',
    role: 'Senior Frontend Developer',
    period: '2023 – Present',
    impact: 'Led the migration to a design system that cut UI delivery time by 35%.',
  },
  {
    company: 'Globex Corp',
    role: 'Frontend Developer',
    period: '2020 – 2023',
    impact: 'Rebuilt the customer portal in React, improving Core Web Vitals by 50%.',
  },
  {
    company: 'Initech Studio',
    role: 'Junior Web Developer',
    period: '2018 – 2020',
    impact: 'Shipped 15+ marketing sites and interactive campaigns for global brands.',
  },
]
