'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Clock } from 'lucide-react';
import Card from '@/components/ui/Card';
import { BlogPost } from '@/types';
import { formatDate } from '@/lib/utils';

interface BlogPostCardProps {
  post: BlogPost;
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className="h-full p-0 overflow-hidden group">
        <div className="relative h-48 sm:h-52 lg:h-56 overflow-hidden bg-[#1a1a3e]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:opacity-80 transition-opacity duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs text-[#a0a0d0] mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readingTime} min read</span>
            <span>•</span>
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
            {post.title}
          </h3>
          <p className="text-sm sm:text-base text-[#a0a0d0] mb-3 line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {post.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded text-xs bg-purple-500/10 text-purple-400 font-medium border border-purple-500/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
}
