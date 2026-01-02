'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, Edit, Trash2, LogOut, Eye } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import ConfirmModal from '@/components/ui/ConfirmModal'
import AdminNav from '@/components/admin/AdminNav'
import { BlogPost } from '@/types'
import { formatDate } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; post: BlogPost | null }>({
    isOpen: false,
    post: null,
  })
  const router = useRouter()
  const supabase = createClient()
  const hasInitialized = useRef(false)

  useEffect(() => {
    if (hasInitialized.current) return
    hasInitialized.current = true
    checkAuth()
    fetchPosts()
  }, [])

  const checkAuth = useCallback(async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/admin/login')
        return
      }
      setUser(user)
    } catch (error) {
      console.error('Auth error:', error)
      router.push('/admin/login')
    }
  }, [router, supabase])

  const fetchPosts = useCallback(async (cacheBust = false) => {
    try {
      const url = cacheBust 
        ? `/api/blog?t=${Date.now()}`
        : '/api/blog';
      
      const response = await fetch(url, {
        headers: {
          'Cache-Control': 'no-cache',
        },
      })
      const data = await response.json()
      if (response.ok) {
        setPosts(data.posts || [])
      } else {
        toast.error(data.error || 'Failed to fetch blog posts')
      }
    } catch (error) {
      console.error('Error fetching posts:', error)
      toast.error('Failed to fetch blog posts')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleDeleteClick = useCallback((post: BlogPost) => {
    if (!post || !post.id) {
      console.error('Invalid post passed to handleDeleteClick:', post)
      toast.error('Invalid post data')
      return
    }
    setDeleteModal({ isOpen: true, post })
  }, [])

  const handleDeleteConfirm = useCallback(async () => {
    const postToDelete = deleteModal.post
    
    if (!postToDelete || !postToDelete.id) {
      console.error('No post selected for deletion')
      toast.error('No post selected')
      setDeleteModal({ isOpen: false, post: null })
      return
    }

    const postId = postToDelete.id

    // Close modal immediately to prevent double-closing
    setDeleteModal({ isOpen: false, post: null })

    try {
      const response = await fetch(`/api/blog/${postId}`, {
        method: 'DELETE',
        headers: {
          'Cache-Control': 'no-cache',
        },
      })

      if (response.ok) {
        toast.success('Blog post deleted successfully')
        // Optimistically remove from state immediately
        setPosts((prev) => prev.filter((p) => p.id !== postId))
        // Wait a bit for DB to commit, then refetch with cache busting
        setTimeout(() => {
          fetchPosts(true)
        }, 300)
      } else {
        const data = await response.json()
        toast.error(data.error || 'Failed to delete post')
      }
    } catch (error) {
      console.error('Error deleting post:', error)
      toast.error('Failed to delete post')
    }
  }, [deleteModal.post, fetchPosts])

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut()
    toast.success('Logged out successfully')
    router.push('/admin/login')
  }, [supabase, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f23]">
        <div className="text-[#a0a0d0]">Loading...</div>
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-[#0f0f23] pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-h2 font-bold mb-2 gradient-text">Blog Management</h1>
              <p className="text-body-sm text-[#a0a0d0]">
                Manage your blog posts
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              <Button size="sm" onClick={() => router.push("/admin/blog/new")}>
                <Plus className="w-4 h-4 mr-2" />
                New Post
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <AdminNav />

          {/* Posts List */}
          {posts.length === 0 ? (
            <Card className="p-8 sm:p-12 text-center">
              <p className="text-body text-[#a0a0d0] mb-6">
                No blog posts yet. Create your first post!
              </p>
              <Button size="sm" onClick={() => router.push("/admin/blog/new")}>
                <Plus className="w-4 h-4 mr-2" />
                Create First Post
              </Button>
            </Card>
          ) : (
            <div className="grid gap-4">
              {posts.map((post) => (
                <Card key={post.id} className="p-4 lg:p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-h4 font-semibold text-white">
                          {post.title}
                        </h3>
                        {post.featured && (
                          <span className="px-2 py-1 text-body-xs font-medium rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/20">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-body-sm text-[#a0a0d0] mb-3 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-body-xs text-[#a0a0d0]">
                        <span>{formatDate(post.publishedAt)}</span>
                        <span>•</span>
                        <span>{post.readingTime} min read</span>
                        <span>•</span>
                        <span>{post.tags.length} tags</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <Link href={`/blog/${post.slug}`} target="_blank">
                          <Eye className="w-4 h-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/admin/blog/${post.id}/edit`)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteClick(post)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, post: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete Blog Post"
        message={`Are you sure you want to delete "${deleteModal.post?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </>
  )
}
