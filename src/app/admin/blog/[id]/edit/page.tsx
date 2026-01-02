'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import RichTextEditor from '@/components/ui/RichTextEditor'
import toast from 'react-hot-toast'

export default function EditBlogPostPage() {
  const params = useParams()
  const id = params.id as string
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    image: '',
    author: 'Jaffer Ali',
    publishedAt: new Date().toISOString().split('T')[0],
    tags: '',
    featured: false,
  })

  useEffect(() => {
    checkAuth()
    fetchPost()
  }, [id])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/admin/login')
      return
    }
    setUser(user)
  }

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/blog/${id}`)
      const data = await response.json()

      if (response.ok && data.post) {
        const post = data.post
        setFormData({
          title: post.title || '',
          excerpt: post.excerpt || '',
          content: post.content || '',
          image: post.image || '',
          author: post.author || 'Jaffer Ali',
          publishedAt: post.published_at ? new Date(post.published_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          tags: (post.tags || []).join(', '),
          featured: post.featured || false,
        })
      } else {
        toast.error('Failed to load blog post')
      }
    } catch (error) {
      console.error('Error fetching post:', error)
      toast.error('Failed to load blog post')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const tagsArray = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)

      const response = await fetch(`/api/blog/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          tags: tagsArray,
          publishedAt: new Date(formData.publishedAt).toISOString(),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Blog post updated successfully!')
        router.push('/admin/blog')
      } else {
        toast.error(data.error || 'Failed to update post')
      }
    } catch (error) {
      console.error('Error updating post:', error)
      toast.error('Failed to update post. Please try again.')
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
          onClick={() => router.push("/admin/blog")}
          className="inline-flex items-center gap-2 text-body-sm text-[#a0a0d0] hover:text-purple-400 mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Blog
        </button>

        <Card className="p-6 lg:p-8">
          <h1 className="text-h2 font-bold mb-6 gradient-text">Edit Blog Post</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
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
                Excerpt *
              </label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                required
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-label-sm font-semibold text-white mb-2">
                Content * (Rich Text)
              </label>
              <RichTextEditor
                value={formData.content}
                onChange={(value) => setFormData(prev => ({ ...prev, content: value }))}
                placeholder="Write your blog post content..."
              />
            </div>

            <div>
              <label className="block text-label-sm font-semibold text-white mb-2">
                Featured Image URL
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Author
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-white mb-2">
                  Published Date
                </label>
                <input
                  type="date"
                  value={formData.publishedAt}
                  onChange={(e) => setFormData(prev => ({ ...prev, publishedAt: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-label-sm font-semibold text-white mb-2">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-body text-white placeholder-[#a0a0a0] focus:outline-none focus:border-purple-500/50 transition-colors"
              />
            </div>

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

            <div className="flex gap-3">
              <Button type="submit" disabled={saving}>
                <Save className="w-4 h-4 mr-2" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button type="button" variant="outline" onClick={() => router.push("/admin/blog")}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
