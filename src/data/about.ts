import { Skill, Experience, Stat } from '@/types'

export const skills: Record<string, Skill[]> = {
  frontend: [
    { name: 'Next.js', level: 95, category: 'frontend' },
    { name: 'React', level: 95, category: 'frontend' },
    { name: 'TypeScript', level: 90, category: 'frontend' },
    { name: 'Tailwind CSS', level: 90, category: 'frontend' },
    { name: 'JavaScript', level: 95, category: 'frontend' },
  ],
  backend: [
    { name: 'Node.js', level: 85, category: 'backend' },
    { name: 'PostgreSQL', level: 80, category: 'backend' },
    { name: 'MongoDB', level: 80, category: 'backend' },
    { name: 'Express', level: 85, category: 'backend' },
  ],
  tools: [
    { name: 'Git', level: 90, category: 'tools' },
    { name: 'Docker', level: 75, category: 'tools' },
    { name: 'AWS', level: 70, category: 'tools' },
    { name: 'CI/CD', level: 80, category: 'tools' },
  ],
}

export const experience: Experience[] = [
  {
    company: 'Tech Innovations Inc.',
    role: 'Senior Full-Stack Developer',
    period: '2021 - Present',
    description: [
      'Led development of multiple high-traffic web applications serving 100K+ users',
      'Improved application performance by 60% through optimization techniques',
      'Mentored junior developers and established coding standards and best practices',
      'Collaborated with cross-functional teams to deliver scalable solutions',
    ],
    technologies: ['Next.js', 'TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    company: 'StartupHub',
    role: 'Full-Stack Developer',
    period: '2019 - 2021',
    description: [
      'Built and maintained the company\'s main SaaS product from scratch',
      'Implemented CI/CD pipelines and automated testing workflows',
      'Collaborated with design team to create pixel-perfect UIs',
      'Reduced deployment time by 70% through automation',
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
  },
  {
    company: 'Digital Agency',
    role: 'Frontend Developer',
    period: '2018 - 2019',
    description: [
      'Developed client websites and web applications',
      'Worked with various frameworks and technologies',
      'Ensured cross-browser compatibility and responsive design',
      'Delivered 20+ projects on time and within budget',
    ],
    technologies: ['React', 'Vue.js', 'JavaScript', 'CSS', 'HTML'],
  },
]

export const stats: Stat = {
  yearsExperience: 6,
  projectsCompleted: 50,
  clientsServed: 30,
  awardsWon: 5,
}
