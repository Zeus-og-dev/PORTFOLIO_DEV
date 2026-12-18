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
  image?: string
  status?: 'in-progress' | 'paused' | 'completed'
}

// ✏️  PLACEHOLDER projects – replace titles, text and links with your own (3–6 recommended).
export const projects: Project[] = [
  {
    id: 'nike-ui',
    title: 'Nike UI Redesign',
    summary: 'A redesign of the Nike website with a focus on accessibility and performance. Implemented a responsive design system and optimized images for faster load times.',
    description:
      'This project involved a complete overhaul of the Nike website, focusing on improving accessibility and performance. I implemented a responsive design system that adapts to various screen sizes and devices. Additionally, I optimized images and assets to ensure faster load times, enhancing the overall user experience.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://nike-ui-three.vercel.app/',
    githubUrl: 'https://github.com/Zeus-og-dev/Nike-Ui',
    colors: ['#111827', '#F59E0B'],
    image: '/images/projects/nike-ui.png',
    status: 'completed',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    summary: 'A personal portfolio website showcasing my projects and skills. Built with React and Tailwind CSS, featuring smooth animations and responsive design.',
    description:
      'This portfolio website serves as a showcase of my projects and skills. It is built using React and Tailwind CSS, providing a modern and responsive design. The site features smooth animations and transitions, enhancing the user experience while navigating through different sections.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Three.js', 'React Three Fiber'],
    liveUrl: 'https://portfolio-dev-bay-nu.vercel.app/',
    githubUrl: 'https://github.com/Zeus-og-dev/PORTFOLIO_DEV',
    colors: ['#1E3A8A', '#FBBF24'],
    image: '/images/projects/portfolio.png',
    status: 'completed',
  }
]
