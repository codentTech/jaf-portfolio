import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Clock } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { getBlogPostBySlug, getAllBlogPosts } from '@/lib/supabase/blog';
import { formatDate } from '@/lib/utils';

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Back Button */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-[#a0a0d0] hover:text-purple-400 mb-6 lg:mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        {/* Post Header */}
        <div className="mb-6 lg:mb-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#a0a0d0] mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readingTime} min read</span>
            <span>•</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span>•</span>
            <span>{post.author}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 lg:mb-6">
            <span className="gradient-text">
              {post.title}
            </span>
          </h1>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-md text-xs sm:text-sm bg-purple-500/10 text-purple-400 font-medium border border-purple-500/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Post Image */}
        <div className="relative h-48 sm:h-64 lg:h-80 rounded-lg overflow-hidden mb-6 lg:mb-8 border border-[#2a2a5e]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            loading="eager"
            priority
          />
        </div>

        {/* Post Content */}
        <article className="prose prose-invert max-w-none prose-headings:text-white prose-headings:font-semibold prose-p:text-[#a0a0d0] prose-p:leading-relaxed prose-a:text-purple-400 prose-strong:text-white prose-code:text-purple-400 prose-code:bg-[#1a1a3e] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-pre:bg-[#1a1a3e] prose-pre:border prose-pre:border-[#2a2a5e]">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
