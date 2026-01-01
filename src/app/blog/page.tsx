'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Clock, Search, Tag, TrendingUp } from 'lucide-react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import { BlogPost } from '@/types';
import { formatDate } from '@/lib/utils';
import Image from 'next/image';

export default function BlogPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/blog');
      const data = await response.json();
      if (response.ok) {
        setBlogPosts(data.posts || []);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const allTags = Array.from(new Set(blogPosts.flatMap(p => p.tags || [])));
  const featuredPosts = blogPosts.filter(p => p.featured).slice(0, 2);
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'all' || (post.tags || []).includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  if (loading) {
    return (
      <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
        <Section title="Blog" subtitle="Loading posts...">
          <div className="text-center text-[#a0a0d0]">Loading...</div>
        </Section>
      </div>
    );
  }

  return (
    <div className="pt-14 sm:pt-16 pb-10 sm:pb-12 lg:pb-16 bg-[#0f0f23] min-h-screen">
      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12 lg:mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white mb-4 lg:mb-6">
            <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl text-[#a0a0d0] leading-relaxed mb-6 lg:mb-8 max-w-4xl mx-auto">
            Insights, tutorials, and thoughts on modern web development, 
            best practices, and the latest technologies.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#a0a0d0]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-[#2a2a5e] bg-[#1a1a3e] text-sm sm:text-base text-white placeholder-[#a0a0a0] focus:border-purple-500/50 focus:outline-none transition-colors"
            />
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: 'Total Posts', value: blogPosts.length },
              { label: 'Categories', value: allTags.length },
              { label: 'Featured', value: featuredPosts.length },
            ].map(({ label, value }) => (
              <div key={label} className="px-4 py-2 rounded-lg bg-[#1a1a3e] border border-[#2a2a5e]">
                <div className="text-lg sm:text-xl font-bold gradient-text">{value}</div>
                <div className="text-xs sm:text-sm text-[#a0a0d0]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <Section title="Featured Articles" subtitle="Must-read posts">
          <div className="grid md:grid-cols-2 gap-4 lg:gap-6 mb-12 lg:mb-16">
            {featuredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="h-full p-0 overflow-hidden group relative">
                  <div className="absolute top-3 right-3 z-10">
                    <div className="px-2.5 py-1 rounded-md bg-purple-500/20 border border-purple-500/50 backdrop-blur-sm">
                      <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                    </div>
                  </div>
                  <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden bg-[#1a1a3e]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                  </div>
                  <div className="p-4 lg:p-5 relative z-10">
                    <div className="flex items-center gap-2 text-xs text-[#a0a0d0] mb-2">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readingTime} min read</span>
                      <span>•</span>
                      <span>{formatDate(post.publishedAt)}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a0a0d0] mb-3 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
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
            ))}
          </div>
        </Section>
      )}

      {/* All Posts with Filter */}
      <Section
        title="All Articles"
        subtitle="Browse all blog posts"
      >
        {/* Tag Filter */}
        {allTags.length > 0 && (
          <div className="mb-6 lg:mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Tag className="w-4 h-4 text-[#a0a0d0]" />
              <span className="text-sm font-medium text-white">Filter by Category:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag('all')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  selectedTag === 'all'
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                    : 'bg-[#1a1a3e] text-[#a0a0d0] border border-[#2a2a5e] hover:border-purple-500/30'
                }`}
              >
                All
              </button>
              {allTags.slice(0, 10).map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    selectedTag === tag
                      ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                      : 'bg-[#1a1a3e] text-[#a0a0d0] border border-[#2a2a5e] hover:border-purple-500/30'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-sm sm:text-base text-[#a0a0d0]">
              No posts found. Try adjusting your search or filter.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {filteredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="h-full p-0 overflow-hidden group">
                  <div className="relative h-40 sm:h-48 lg:h-56 overflow-hidden bg-[#1a1a3e]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-4 lg:p-5">
                    <div className="flex items-center gap-2 text-xs text-[#a0a0d0] mb-2">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readingTime} min read</span>
                      <span>•</span>
                      <span>{formatDate(post.publishedAt)}</span>
                    </div>
                    <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a0a0d0] mb-3 line-clamp-2 leading-relaxed">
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
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
