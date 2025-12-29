import Link from 'next/link'
import { Clock } from 'lucide-react'
import Section from '@/components/ui/Section'
import BlogPostCard from '@/components/blog/BlogPostCard'
import { getAllBlogPosts } from '@/lib/supabase/blog'

export default async function BlogPage() {
  const blogPosts = await getAllBlogPosts()

  return (
    <Section
      title="Blog"
      subtitle="Insights, tutorials, and thoughts on modern web development"
      className="pt-24 sm:pt-28"
    >
      {blogPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600 dark:text-slate-400">
            No blog posts yet. Check back soon!
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {blogPosts.map((post, index) => (
            <BlogPostCard key={post.id} post={post} index={index} />
          ))}
        </div>
      )}
    </Section>
  )
}
