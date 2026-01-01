'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink, Github, Filter, Sparkles } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Project } from '@/types';

export default function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (projects.length > 0) {
      setFeaturedProjects(projects.filter(p => p.featured).slice(0, 3));
    }
  }, [projects]);

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      const data = await response.json();
      if (response.ok) {
        setProjects(data.projects || []);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const allTechs = Array.from(new Set(projects.flatMap(p => p.techStack || [])));
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => (p.techStack || []).includes(filter));

  if (loading) {
    return (
      <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
        <Section title="Portfolio" subtitle="Loading projects...">
          <div className="text-center text-[#a0a0d0]">Loading...</div>
        </Section>
      </div>
    );
  }

  return (
    <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12 lg:mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-4 lg:mb-6">
            <span className="gradient-text">My Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-[#a0a0d0] leading-relaxed mb-6 lg:mb-8 max-w-4xl mx-auto">
            A collection of projects showcasing my expertise in modern web development, 
            from full-stack applications to innovative solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'All Projects', value: projects.length },
              { label: 'Featured', value: featuredProjects.length },
              { label: 'Technologies', value: allTechs.length },
            ].map(({ label, value }) => (
              <div key={label} className="px-4 py-2 rounded-lg bg-[#1a1a3e] border border-[#2a2a5e]">
                <div className="text-lg sm:text-xl font-bold gradient-text">{value}</div>
                <div className="text-xs sm:text-sm text-[#a0a0d0]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <Section title="Featured Projects" subtitle="Highlighted work that showcases my best projects">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-12 lg:mb-16">
            {featuredProjects.map((project) => (
              <Link key={project.id} href={`/portfolio/${project.slug}`}>
                <Card className="h-full p-0 overflow-hidden group relative">
                  <div className="absolute top-3 right-3 z-10">
                    <div className="px-2.5 py-1 rounded-md bg-purple-500/20 border border-purple-500/50 backdrop-blur-sm">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                  </div>
                  <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden bg-[#1a1a3e]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  </div>
                  <div className="p-4 lg:p-5 relative z-10">
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a0a0d0] mb-3 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-purple-400">
                      View Project
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* All Projects with Filter */}
      <Section
        title="All Projects"
        subtitle="Browse through all my work"
      >
        {/* Filter */}
        {allTechs.length > 0 && (
          <div className="mb-6 lg:mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Filter className="w-4 h-4 text-[#a0a0d0]" />
              <span className="text-sm font-medium text-white">Filter by Technology:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                    : 'bg-[#1a1a3e] text-[#a0a0d0] border border-[#2a2a5e] hover:border-purple-500/30'
                }`}
              >
                All
              </button>
              {allTechs.slice(0, 8).map((tech) => (
                <button
                  key={tech}
                  onClick={() => setFilter(tech)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    filter === tech
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                      : 'bg-[#1a1a3e] text-[#a0a0d0] border border-[#2a2a5e] hover:border-purple-500/30'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm sm:text-base text-[#a0a0d0]">
              No projects found with this filter.
          </p>
        </div>
      ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {filteredProjects.map((project) => (
            <Link key={project.id} href={`/portfolio/${project.slug}`}>
              <Card className="h-full p-0 overflow-hidden group">
                  <div className="relative h-40 sm:h-48 lg:h-56 overflow-hidden bg-[#1a1a3e]">
                    <Image
                    src={project.image}
                    alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                  <div className="p-4 lg:p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white group-hover:text-purple-400 transition-colors flex-1">
                    {project.title}
                  </h3>
                      {project.featured && (
                        <Sparkles className="w-4 h-4 text-purple-400 ml-2 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#a0a0d0] mb-3 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {(project.techStack || []).slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                          className="px-2 py-1 rounded text-xs bg-[#0f0f23] text-[#a0a0d0] border border-[#2a2a5e]"
                      >
                        {tech}
                      </span>
                    ))}
                      {(project.techStack || []).length > 3 && (
                        <span className="px-2 py-1 rounded text-xs bg-[#0f0f23] text-[#a0a0d0] border border-[#2a2a5e]">
                          +{(project.techStack || []).length - 3}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-purple-400">
                        View Details
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                      <div className="flex gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 rounded-md bg-[#1a1a3e] border border-[#2a2a5e] text-[#a0a0d0] hover:text-purple-400 hover:border-purple-500/50 transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 rounded-md bg-[#1a1a3e] border border-[#2a2a5e] text-[#a0a0d0] hover:text-purple-400 hover:border-purple-500/50 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Section>
    </div>
  );
}
