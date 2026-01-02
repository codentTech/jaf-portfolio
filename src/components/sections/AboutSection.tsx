'use client';

import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { stats } from '@/data/about';

export default function AboutSection() {
  return (
    <Section
      title="About"
      subtitle="Full-Stack Developer with expertise in modern web technologies"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mb-6 sm:mb-8 lg:mb-10">
          <div className="space-y-3 sm:space-y-4">
            <p className="text-sm sm:text-base lg:text-lg text-[#a0a0d0] mb-3 sm:mb-4 leading-relaxed">
              I&apos;m a Full-Stack Developer with over {stats.yearsExperience} years of experience building
              modern web applications. I specialize in Next.js, React, and TypeScript.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-[#a0a0d0] mb-3 sm:mb-4 leading-relaxed">
              My approach combines clean code architecture with performance optimization, ensuring
              that every project is fast and maintainable.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md bg-[#1a1a3e] border border-[#2a2a5e] text-xs sm:text-sm text-[#a0a0d0] hover:text-purple-400 hover:border-purple-500/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { label: 'Experience', value: `${stats.yearsExperience}+ years` },
              { label: 'Projects', value: `${stats.projectsCompleted}+` },
              { label: 'Clients', value: `${stats.clientsServed}+` },
              { label: 'Awards', value: `${stats.awardsWon}+` },
            ].map(({ label, value }) => (
              <Card key={label} className="p-3 sm:p-4 lg:p-5 text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold gradient-text mb-1 sm:mb-2">{value}</div>
                <div className="text-xs sm:text-sm text-[#a0a0d0]">{label}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
