'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Project } from '@/types';

export default function ProjectsSection() {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        const data = await response.json();
        if (response.ok) {
          const projects = (data.projects || []).filter((p: Project) => p.featured).slice(0, 3);
          setFeaturedProjects(projects);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading || featuredProjects.length === 0) {
    return null;
  }

  return (
    <Section
      title="Featured Work"
      subtitle="A selection of recent projects"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {featuredProjects.map((project) => (
          <Link key={project.id} href={`/portfolio/${project.slug}`}>
            <Card className="h-full p-0 overflow-hidden group">
              <div className="relative h-40 sm:h-48 lg:h-56 overflow-hidden bg-[#1a1a3e]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:opacity-80 transition-opacity"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="p-4 lg:p-5">
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a0a0d0] mb-3 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {(project.techStack || []).slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded text-xs bg-[#0f0f23] text-[#a0a0d0] border border-[#2a2a5e]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-purple-400">
                  View
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
      <div className="text-center">
        <Button size="md" variant="outline" asChild>
          <Link href="/portfolio">
            View All
            <ArrowRight className="ml-1.5 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
