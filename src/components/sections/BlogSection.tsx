import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import BlogPostCard from '@/components/blog/BlogPostCard';
import { getFeaturedBlogPosts } from '@/lib/supabase/blog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function BlogSection() {
  const posts = await getFeaturedBlogPosts();

  if (posts.length === 0) {
    return null;
  }

  return (
    <Section
      title="Latest Blog Posts"
      subtitle="Insights and tutorials on modern web development"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {posts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
      <div className="text-center">
        <Button size="md" variant="outline" asChild>
          <Link href="/blog">
            View All Posts
            <ArrowRight className="ml-1.5 w-4 h-4" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
