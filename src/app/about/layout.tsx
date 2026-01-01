import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Jaffer Ali, a Full-Stack Developer specializing in Next.js, React, and TypeScript.',
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}


