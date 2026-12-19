'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Clock,
  BookOpen,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Search,
  User,
  Tag,
  ArrowUpDown,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { BlogPost } from '@/types';
import { getBlogPosts, getBlogPostTimestamp } from '@/lib/supabase/data';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';

const POSTS_PER_PAGE = 6;
export type BlogSortOption = 'recent' | 'oldest' | 'alphabetical';

function getReadTimeMinutes(content?: string): number {
  const wordCount = content ? content.trim().split(/\s+/).filter(Boolean).length : 300;
  return Math.max(2, Math.ceil(wordCount / 200));
}

export default function BlogPageClient({ initialPosts = [] }: { initialPosts?: BlogPost[] }) {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<BlogSortOption>('recent');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loading, setLoading] = useState(initialPosts.length === 0);

  useEffect(() => {
    if (initialPosts && initialPosts.length > 0) return;
    let isMounted = true;
    getBlogPosts(true).then((data) => {
      if (isMounted) {
        if (data) setPosts(data);
        setLoading(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [initialPosts]);

  useEffect(() => {
    const handleUpdate = () => {
      getBlogPosts(true).then((data) => {
        if (data) setPosts(data);
      });
    };
    window.addEventListener('ostrune_blog_updated', handleUpdate);
    return () => window.removeEventListener('ostrune_blog_updated', handleUpdate);
  }, []);

  const filteredPosts = posts.filter((p) => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.target_keyword && p.target_keyword.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'recent') {
      const timeB = getBlogPostTimestamp(b);
      const timeA = getBlogPostTimestamp(a);
      if (timeB !== timeA) return timeB - timeA;
      return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
    }
    if (sortBy === 'oldest') {
      const timeA = getBlogPostTimestamp(a);
      const timeB = getBlogPostTimestamp(b);
      if (timeA !== timeB) return timeA - timeB;
      return new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime();
    }
    return a.title.localeCompare(b.title);
  });

  const featuredPost = sortedPosts.find((p) => p.is_published) || sortedPosts[0];
  const gridPosts = sortedPosts.filter((p) => p.id !== featuredPost?.id);
  const totalPages = Math.max(1, Math.ceil(gridPosts.length / POSTS_PER_PAGE));
  const effectiveCurrentPage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = (effectiveCurrentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = gridPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 420, behavior: 'smooth' });
  };

  return (
    <div style={{ paddingBlock: 'clamp(3.5rem, 7vw, 6.5rem)' }} className="min-h-[100dvh]">
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="sketch-tape text-[var(--accent-blue)]">
            Engineering Field Notes
          </span>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
            Practical blueprints for{' '}
            <span className="relative inline-block text-[var(--accent-purple)]">
              speed, SEO, and growth
              <DoodleUnderline color="var(--accent-purple)" className="absolute left-0 -bottom-2 w-full h-3" />
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] prose-measure">
            Step-by-step engineering write-ups covering Next.js runtime performance, Core Web Vitals repairs, and search architecture.
          </p>
        </div>

        {/* Featured Post */}
        {!loading && featuredPost && (
          <div className="sketch-offset-box overflow-hidden group">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px] bg-[var(--surface-paper)] border-b lg:border-b-0 lg:border-r border-dashed border-[var(--border-sketch)]">
                <Image
                  src={
                    featuredPost.cover_image_url ||
                    `/api/blog-banner?title=${encodeURIComponent(featuredPost.title)}&category=${encodeURIComponent(featuredPost.category)}&excerpt=${encodeURIComponent(featuredPost.excerpt || '')}&city=${encodeURIComponent(featuredPost.city || 'Global')}`
                  }
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[var(--surface-card)] border border-[var(--border-strong)] font-mono-stats text-xs font-semibold text-[var(--accent-purple)]">
                  Featured Note
                </span>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-stats text-[var(--ink-muted)]">
                    <span className="uppercase font-semibold text-[var(--accent-blue)]">
                      {featuredPost.category.replace('_', ' ')}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} />{' '}
                      {new Date(featuredPost.published_at || featuredPost.created_at).toLocaleDateString('en-US', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={12} /> {getReadTimeMinutes(featuredPost.content)} min read
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] leading-snug">
                    <Link href={`/blog/${featuredPost.slug}`} className="hover:text-[var(--accent-purple)] transition-colors">
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-[var(--ink-secondary)] line-clamp-3 prose-measure">
                    {featuredPost.excerpt}
                  </p>

                  {featuredPost.target_keyword && (
                    <span className="inline-flex items-center gap-1 font-mono-stats text-xs px-2.5 py-1 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--ink-secondary)]">
                      <Tag size={11} className="text-[var(--accent-teal)]" /> #{featuredPost.target_keyword.replace(/\s+/g, '-')}
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-dashed border-[var(--border-sketch)] flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-mono-stats text-[var(--ink-secondary)]">
                    <User size={13} className="text-[var(--accent-amber)]" />
                    {featuredPost.author_name || 'Ostrune Team'}
                  </span>
                  <Button href={`/blog/${featuredPost.slug}`} variant="primary" size="sm">
                    <span>Read Guide</span>
                    <ArrowUpRight size={14} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search, Sort & Filters */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-3 text-[var(--ink-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search articles by title or keyword..."
                className="w-full pl-10 pr-16 py-2.5 text-sm rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-sketch)] text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent-blue)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs font-mono-stats font-semibold text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] text-xs font-mono-stats">
              <ArrowUpDown size={14} className="text-[var(--accent-purple)]" />
              <select
                aria-label="Sort articles"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as BlogSortOption);
                  setCurrentPage(1);
                }}
                className="bg-transparent text-[var(--ink-primary)] font-semibold focus:outline-none cursor-pointer"
              >
                <option value="recent">Most Recent</option>
                <option value="oldest">Oldest First</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Articles' },
              { id: 'seo', label: 'SEO' },
              { id: 'web_dev', label: 'Web Dev' },
              { id: 'app_dev', label: 'App Dev' },
              { id: 'website_upgrade', label: 'Speed Upgrade' },
              { id: 'local_business', label: 'Local Business' },
              { id: 'meta_ads', label: 'Meta Ads' },
              { id: 'ugc_ads', label: 'UGC Ads' },
              { id: 'sales_growth', label: 'CRO' },
              { id: 'general', label: 'General' },
            ].map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFilter(item.id);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--surface-primary)] border-[var(--ink-primary)]'
                      : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-sketch)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Posts Grid (Asymmetric 2-col alternating notebook cards, avoiding 3-equal-column row) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-72 sketch-skeleton" />
            <div className="h-72 sketch-skeleton" />
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="sketch-card p-10 text-center space-y-3 max-w-lg mx-auto">
            <BookOpen size={30} className="mx-auto text-[var(--accent-purple)]" />
            <h3 className="text-lg font-bold text-[var(--ink-primary)]">No Matching Articles</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Try a different keyword or reset the category filter.
            </p>
          </div>
        ) : gridPosts.length === 0 ? null : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <AnimatePresence mode="popLayout">
                {paginatedPosts.map((post, idx) => {
                  const pubDate = post.published_at || post.created_at;
                  const formattedDate = pubDate
                    ? new Date(pubDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
                    : 'Recent';
                  const spanClass = idx % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5';

                  return (
                    <motion.article
                      layout
                      key={post.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`${spanClass} sketch-card overflow-hidden flex flex-col justify-between group`}
                    >
                      <div className="relative h-52 w-full bg-[var(--surface-paper)] border-b border-dashed border-[var(--border-sketch)]">
                        <Image
                          src={
                            post.cover_image_url ||
                            `/api/blog-banner?title=${encodeURIComponent(post.title)}&category=${encodeURIComponent(post.category)}&excerpt=${encodeURIComponent(post.excerpt || '')}&city=${encodeURIComponent(post.city || 'Global')}`
                          }
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-[6px] bg-[var(--surface-card)] border border-[var(--border-strong)] font-mono-stats text-[11px] font-semibold uppercase text-[var(--ink-primary)]">
                          {post.category.replace('_', ' ')}
                        </span>
                        {post.city && (
                          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-[6px] bg-[var(--surface-card)] border border-[var(--border-sketch)] font-mono-stats text-[11px] text-[var(--ink-secondary)] inline-flex items-center gap-1">
                            <MapPin size={10} className="text-[var(--accent-blue)]" /> {post.city}
                          </span>
                        )}
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-mono-stats text-[var(--ink-muted)]">
                            <span>{formattedDate}</span>
                            <span>•</span>
                            <span>{getReadTimeMinutes(post.content)} min read</span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] leading-snug">
                            <Link href={`/blog/${post.slug}`} className="hover:text-[var(--accent-purple)] transition-colors">
                              {post.title}
                            </Link>
                          </h3>
                          <p className="text-sm text-[var(--ink-secondary)] line-clamp-2">{post.excerpt}</p>
                        </div>

                        <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] flex items-center justify-between text-xs font-mono-stats">
                          <span className="text-[var(--ink-muted)] truncate max-w-[140px]">
                            By {post.author_name || 'Ostrune'}
                          </span>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-[var(--accent-purple)] hover:underline"
                          >
                            <span>Read Guide</span>
                            <ArrowUpRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>

            {totalPages > 1 && (
              <div className="pt-6 border-t border-dashed border-[var(--border-sketch)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-stats">
                <p className="text-[var(--ink-muted)]">
                  Showing {startIndex + 1}–{Math.min(startIndex + POSTS_PER_PAGE, gridPosts.length)} of {gridPosts.length}
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handlePageChange(effectiveCurrentPage - 1)}
                    disabled={effectiveCurrentPage === 1}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft size={14} /> Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-9 h-9 rounded-[8px] font-bold border cursor-pointer ${
                        effectiveCurrentPage === pageNum
                          ? 'bg-[var(--ink-primary)] text-[var(--surface-primary)] border-[var(--ink-primary)]'
                          : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-sketch)]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handlePageChange(effectiveCurrentPage + 1)}
                    disabled={effectiveCurrentPage === totalPages}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] disabled:opacity-40 cursor-pointer"
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
