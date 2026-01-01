import { Service } from '@/types'

export const services: Omit<Service, 'slug' | 'content' | 'featured' | 'createdAt'>[] = [
  {
    id: '1',
    title: 'Web Development',
    description: 'Building modern, scalable web applications using cutting-edge technologies and best practices.',
    icon: 'Code',
    features: [
      'Custom web applications',
      'Responsive design',
      'Performance optimization',
      'SEO implementation',
    ],
  },
  {
    id: '2',
    title: 'Next.js Applications',
    description: 'Creating fast, SEO-optimized applications with Next.js for exceptional user experiences.',
    icon: 'Zap',
    features: [
      'Server-side rendering',
      'Static site generation',
      'API routes',
      'Image optimization',
    ],
  },
  {
    id: '3',
    title: 'SaaS Dashboards',
    description: 'Designing and developing comprehensive SaaS dashboards with real-time analytics.',
    icon: 'BarChart',
    features: [
      'Data visualization',
      'Real-time updates',
      'Custom reports',
      'User management',
    ],
  },
  {
    id: '4',
    title: 'E-Commerce Solutions',
    description: 'Building secure, scalable e-commerce platforms with payment integration.',
    icon: 'ShoppingCart',
    features: [
      'Payment processing',
      'Inventory management',
      'Order tracking',
      'Admin dashboard',
    ],
  },
  {
    id: '5',
    title: 'Performance & SEO',
    description: 'Optimizing applications for speed, Core Web Vitals, and search engine visibility.',
    icon: 'TrendingUp',
    features: [
      'Core Web Vitals optimization',
      'SEO best practices',
      'Speed optimization',
      'Analytics integration',
    ],
  },
]
