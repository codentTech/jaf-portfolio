import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Section from '@/components/ui/Section'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import BlogPostCard from '@/components/blog/BlogPostCard'
import { getFeaturedBlogPosts } from '@/lib/supabase/blog'

export default async function BlogSection() {
  const posts = await getFeaturedBlogPosts()

  if (posts.length === 0) {
    return null
  }

  return (
    <Section
      title="Latest Blog Posts"
      subtitle="Insights and tutorials on modern web development"
      className="bg-white dark:bg-slate-950"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
        {posts.map((post, index) => (
          <BlogPostCard key={post.id} post={post} index={index} />
        ))}
      </div>
      <div className="text-center">
        <Button size="lg" variant="outline" asChild>
          <Link href="/blog">
            View All Posts
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </Button>
      </div>
    </Section>
  )
}
