import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag, CheckCircle, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { getProjectBySlug, getAllProjects } from '@/lib/supabase/projects';
import { formatDate } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        {/* Back Button */}
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm text-[#a0a0d0] hover:text-purple-400 mb-6 lg:mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        {/* Project Hero */}
        <div className="mb-8 lg:mb-12">
          <div className="flex items-center gap-2 mb-4">
            {project.featured && (
              <span className="px-3 py-1 rounded-md bg-purple-500/10 text-purple-400 text-xs font-medium border border-purple-500/20">
                Featured Project
              </span>
            )}
            <span className="px-3 py-1 rounded-md bg-[#1a1a3e] text-[#a0a0d0] text-xs font-medium border border-[#2a2a5e] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(project.createdAt)}
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-4 lg:mb-6">
            <span className="gradient-text">
              {project.title}
            </span>
          </h1>
          
          <p className="text-base sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-[#a0a0d0] mb-6 lg:mb-8 leading-relaxed max-w-4xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button size="md" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-1.5 w-4 h-4" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.githubUrl && (
              <Button size="md" variant="outline" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-1.5 w-4 h-4" />
                  View Code
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Project Image */}
        <div className="relative h-64 sm:h-80 lg:h-96 rounded-lg overflow-hidden mb-8 lg:mb-12 border border-[#2a2a5e] shadow-2xl">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            loading="eager"
            priority
          />
        </div>

        {/* Project Details Grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            {/* The Challenge */}
            <Card className="p-5 lg:p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <Tag className="w-4 h-4 text-purple-400" />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white">The Challenge</h2>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-sm sm:text-base text-[#a0a0d0] leading-relaxed whitespace-pre-line">
                  {project.problem}
                </p>
              </div>
            </Card>

            {/* The Solution */}
            <Card className="p-5 lg:p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <CheckCircle className="w-4 h-4 text-purple-400" />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white">The Solution</h2>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-sm sm:text-base text-[#a0a0d0] leading-relaxed whitespace-pre-line">
                  {project.solution}
                </p>
              </div>
            </Card>

            {/* The Result */}
            <Card className="p-5 lg:p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <ArrowRight className="w-4 h-4 text-purple-400" />
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white">The Result</h2>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-sm sm:text-base text-[#a0a0d0] leading-relaxed whitespace-pre-line">
                  {project.result}
                </p>
              </div>
            </Card>

            {/* Long Description */}
            {project.longDescription && (
              <Card className="p-5 lg:p-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Project Overview</h2>
                <div className="prose prose-invert max-w-none">
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]}
                    className="text-sm sm:text-base text-[#a0a0d0] leading-relaxed"
                  >
                    {project.longDescription}
                  </ReactMarkdown>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4 lg:space-y-6">
            {/* Tech Stack */}
            <Card className="p-5 lg:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Tag className="w-4 h-4 text-purple-400" />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {(project.techStack || []).map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-md text-xs sm:text-sm bg-purple-500/10 text-purple-400 font-medium border border-purple-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>

            {/* Project Info */}
            <Card className="p-5 lg:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Project Details</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-xs text-[#a0a0d0] block mb-1">Date</span>
                  <span className="text-sm text-white font-medium">{formatDate(project.createdAt)}</span>
                </div>
                <div>
                  <span className="text-xs text-[#a0a0d0] block mb-1">Status</span>
                  <span className="text-sm text-white font-medium">{project.featured ? 'Featured' : 'Completed'}</span>
                </div>
                {(project.techStack || []).length > 0 && (
                  <div>
                    <span className="text-xs text-[#a0a0d0] block mb-1">Technologies</span>
                    <span className="text-sm text-white font-medium">{(project.techStack || []).length} technologies</span>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Links */}
            {(project.liveUrl || project.githubUrl) && (
              <Card className="p-5 lg:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Quick Links</h3>
                <div className="space-y-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a1a3e] border border-[#2a2a5e] text-sm text-white hover:border-purple-500/50 hover:text-purple-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit Live Site
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a1a3e] border border-[#2a2a5e] text-sm text-white hover:border-purple-500/50 hover:text-purple-400 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View Source Code
                    </a>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Related Projects CTA */}
        <Card className="p-6 lg:p-8 text-center bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-cyan-500/10 border-purple-500/20">
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">Interested in working together?</h3>
          <p className="text-sm sm:text-base text-[#a0a0d0] mb-4">
            Let&apos;s discuss your next project and bring your ideas to life.
          </p>
          <Button size="md" asChild>
            <Link href="/contact">
              Get In Touch
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </Button>
        </Card>
      </div>
    </div>
  );
}
