import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import Button from '@/components/ui/Button'
import { getProjectBySlug, getAllProjects } from '@/lib/supabase/projects'
import { formatDate } from '@/lib/utils'

export async function generateStaticParams() {
  const projects = await getAllProjects()
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug)
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }
  return {
    title: project.title,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Back Button */}
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-cyan-400 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Portfolio
        </Link>

        {/* Project Image */}
        <div className="relative h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden mb-8 sm:mb-12 shadow-2xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Project Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-4 sm:mb-6">
            <span className="gradient-text">
              {project.title}
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-400 mb-6 sm:mb-8 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <Button asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 w-5 h-5" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.githubUrl && (
              <Button variant="outline" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 w-5 h-5" />
                  View Code
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Project Details */}
        <div className="prose prose-slate dark:prose-invert max-w-none mb-12">
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-lg bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-cyan-400 font-semibold text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Project Info</h3>
              <div className="space-y-2 text-slate-600 dark:text-slate-400">
                <p><span className="font-semibold">Date:</span> {formatDate(project.createdAt)}</p>
                <p><span className="font-semibold">Status:</span> {project.featured ? 'Featured' : 'Completed'}</p>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Challenge</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">{project.problem}</p>

          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Solution</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">{project.solution}</p>

          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Result</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">{project.result}</p>
        </div>
      </div>
    </div>
  )
}
