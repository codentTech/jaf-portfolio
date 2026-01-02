'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Save, Plus, X } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import RichTextEditor from '@/components/ui/RichTextEditor'
import toast from 'react-hot-toast'

export default function EditProjectPage() {
  const params = useParams()
  const id = params.id as string
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    longDescription: '',
    image: '',
    images: [] as string[],
    video: '',
    techStack: [] as string[],
    liveUrl: '',
    githubUrl: '',
    problem: '',
    solution: '',
    result: '',
    featured: false,
  })

  const [newImage, setNewImage] = useState('')
  const [newTech, setNewTech] = useState('')

  useEffect(() => {
    checkAuth()
    fetchProject()
  }, [id])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/admin/login')
      return
    }
    setUser(user)
  }

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${id}`)
      const data = await response.json()

      if (response.ok && data.project) {
        const project = data.project
        setFormData({
          title: project.title || '',
          description: project.description || '',
          longDescription: project.long_description || project.longDescription || '',
          image: project.image || '',
          images: project.images || [],
          video: project.video || '',
          techStack: project.tech_stack || project.techStack || [],
          liveUrl: project.live_url || project.liveUrl || '',
          githubUrl: project.github_url || project.githubUrl || '',
          problem: project.problem || '',
          solution: project.solution || '',
          result: project.result || '',
          featured: project.featured || false,
        })
      } else {
        toast.error('Failed to load project')
      }
    } catch (error) {
      console.error('Error fetching project:', error)
      toast.error('Failed to load project')
    } finally {
      setLoading(false)
    }
  }

  const addImage = () => {
    if (newImage.trim()) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, newImage.trim()]
      }))
      setNewImage('')
    }
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const addTech = () => {
    if (newTech.trim()) {
      setFormData(prev => ({
        ...prev,
        techStack: [...prev.techStack, newTech.trim()]
      }))
      setNewTech('')
    }
  }

  const removeTech = (index: number) => {
    setFormData(prev => ({
      ...prev,
      techStack: prev.techStack.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const response = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Project updated successfully!')
        router.push('/admin/portfolio')
      } else {
        toast.error(data.error || 'Failed to update project')
      }
    } catch (error) {
      console.error('Error updating project:', error)
      toast.error('Failed to update project. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f23]">
        <div className="text-body text-[#a0a0d0]">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0f0f23] pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <button
          onClick={() => router.push("/admin/portfolio")}
          className="inline-flex items-center gap-2 text-body-sm text-[#a0a0d0] hover:text-purple-400 mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Portfolio
        </button>

        <Card className="p-6 lg:p-8">
          <h1 className="text-h2 font-bold mb-6 gradient-text">
            Edit Project
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
              <h2 className="text-h3 font-semibold text-white mb-4">Basic Information</h2>
              
              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Short Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  required
                  rows={2}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Long Description * (Rich Text)
                </label>
                <RichTextEditor
                  value={formData.longDescription}
                  onChange={(value) => setFormData(prev => ({ ...prev, longDescription: value }))}
                  placeholder="Enter detailed project description..."
                />
              </div>
            </div>

            {/* Images & Media */}
            <div className="space-y-4">
              <h2 className="text-h3 font-semibold text-white mb-4">Images & Media</h2>
              
              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Featured Image URL *
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Images
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="url"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
                    placeholder="Image URL"
                    className="flex-1 px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                  <Button type="button" onClick={addImage} variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.images.map((img, index) => (
                    <span key={index} className="inline-flex items-center gap-2 px-3 py-1 bg-[#1a1a3e] border border-[#2a2a5e] rounded-lg text-body-sm text-white">
                      <span className="truncate max-w-xs">{img}</span>
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Video URL (optional)
                </label>
                <input
                  type="url"
                  value={formData.video}
                  onChange={(e) => setFormData(prev => ({ ...prev, video: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>
            </div>

            {/* Tech Stack */}
            <div className="space-y-4">
              <h2 className="text-h3 font-semibold text-white mb-4">Tech Stack</h2>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newTech}
                  onChange={(e) => setNewTech(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
                  placeholder="Technology name"
                  className="flex-1 px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                />
                <Button type="button" onClick={addTech} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.techStack.map((tech, index) => (
                  <span key={index} className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg text-body-sm">
                    {tech}
                    <button
                      type="button"
                      onClick={() => removeTech(index)}
                      className="text-sky-600 hover:text-sky-700"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="space-y-4">
              <h2 className="text-h3 font-semibold text-white mb-4">Links</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-label-sm font-semibold text-white mb-2">
                    Live URL
                  </label>
                  <input
                    type="url"
                    value={formData.liveUrl}
                    onChange={(e) => setFormData(prev => ({ ...prev, liveUrl: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-label-sm font-semibold text-white mb-2">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={formData.githubUrl}
                    onChange={(e) => setFormData(prev => ({ ...prev, githubUrl: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-4">
              <h2 className="text-h3 font-semibold text-white mb-4">Project Details</h2>
              
              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Problem * (Rich Text)
                </label>
                <RichTextEditor
                  value={formData.problem}
                  onChange={(value) => setFormData(prev => ({ ...prev, problem: value }))}
                  placeholder="Describe the problem..."
                />
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Solution * (Rich Text)
                </label>
                <RichTextEditor
                  value={formData.solution}
                  onChange={(value) => setFormData(prev => ({ ...prev, solution: value }))}
                  placeholder="Describe the solution..."
                />
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Result * (Rich Text)
                </label>
                <RichTextEditor
                  value={formData.result}
                  onChange={(value) => setFormData(prev => ({ ...prev, result: value }))}
                  placeholder="Describe the results..."
                />
              </div>
            </div>

            {/* Featured */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="w-4 h-4 rounded border-[#2a2a5e] bg-[#1a1a3e] text-purple-500 focus:ring-purple-500 focus:ring-2"
              />
              <label htmlFor="featured" className="text-body-sm font-semibold text-white">
                Featured (show on homepage)
              </label>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button type="submit" disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.push("/admin/portfolio")}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

