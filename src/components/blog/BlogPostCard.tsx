'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import Card from '@/components/ui/Card'
import { BlogPost } from '@/types'
import { formatDate } from '@/lib/utils'

interface BlogPostCardProps {
  post: BlogPost
  index: number
}

export default function BlogPostCard({ post, index }: BlogPostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/blog/${post.slug}`}>
        <Card className="h-full p-0 overflow-hidden group">
          <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
              <Clock className="w-4 h-4" />
              <span>{post.readingTime} min read</span>
              <span>•</span>
              <span>{formatDate(post.publishedAt)}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4 group-hover:text-sky-600 dark:group-hover:text-cyan-400 transition-colors">
              {post.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4 sm:mb-6 line-clamp-2">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-lg bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-cyan-400 font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}

