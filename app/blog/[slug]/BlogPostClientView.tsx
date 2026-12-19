'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock, User, ArrowLeft, ArrowRight, MapPin, Tag, Compass } from 'lucide-react';
import Button from '@/components/ui/Button';
import RichArticleContent from '@/components/blog/RichArticleContent';
import BlogEndCta from '@/components/blog/BlogEndCta';
import { BlogPost } from '@/types';
import { getBlogPosts } from '@/lib/supabase/data';

interface BlogPostClientViewProps {
  slug: string;
  serverPost: BlogPost | null;
  serverRelated: BlogPost[];
}

export default function BlogPostClientView({
  slug,
  serverPost,
  serverRelated,
}: BlogPostClientViewProps) {
  const [post, setPost] = useState<BlogPost | null>(serverPost);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>(serverRelated);
  const [loading, setLoading] = useState<boolean>(!serverPost);

  useEffect(() => {
    if (serverPost) return;

    async function loadPublishedPost() {
      try {
        const publishedPosts = await getBlogPosts(true);
        const found = publishedPosts.find((p) => p.slug === slug) || null;
        setPost(found);

        if (found) {
          const relatedByCategory = publishedPosts
            .filter((p) => p.slug !== slug && p.category === found.category)
            .slice(0, 2);
          setRelatedPosts(
            relatedByCategory.length > 0
              ? relatedByCategory
              : publishedPosts.filter((p) => p.slug !== slug).slice(0, 2)
          );
        }
      } catch {
        // ignore fallback
      } finally {
        setLoading(false);
      }
    }
    loadPublishedPost();
  }, [slug, serverPost]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 space-y-6 min-h-[75dvh]">
        <div className="h-8 w-36 sketch-skeleton" />
        <div className="h-14 w-3/4 sketch-skeleton" />
        <div className="h-80 w-full sketch-skeleton" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-[75dvh] flex items-center justify-center px-6 py-20">
        <div className="sketch-offset-box max-w-md w-full text-center space-y-5 p-8">
          <div className="w-12 h-12 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--accent-amber)] flex items-center justify-center mx-auto">
            <Compass size={26} />
          </div>
          <h1 className="text-2xl font-bold text-[var(--ink-primary)]">Article Unavailable</h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            This field note may have been archived or moved.
          </p>
          <Button href="/blog" variant="primary" size="md" className="w-full">
            <ArrowLeft size={16} />
            <span>Back to Field Notes</span>
          </Button>
        </div>
      </div>
    );
  }

  const wordCount = post.content ? post.content.split(/\s+/).length : 300;
  const readTimeMinutes = Math.max(2, Math.ceil(wordCount / 200));
  const pubDate = post.published_at || post.created_at;
  const formattedDate = pubDate
    ? new Date(pubDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Recent';

  const faqItems: { question: string; answer: string }[] = [];
  if (post.content) {
    const lines = post.content.split('\n');
    let currentQ = '';
    let currentA: string[] = [];
    for (const raw of lines) {
      const line = raw.trim();
      const headingMatch = line.match(/^#{2,4}\s+(.+)/);
      const boldQuestionMatch = line.match(/^\*\*(?:Q:\s*|)(.+\?)\*\*/);
      const isQuestion = (headingMatch && headingMatch[1].trim().endsWith('?')) || boldQuestionMatch;
      if (isQuestion) {
        if (currentQ && currentA.length > 0) {
          faqItems.push({ question: currentQ, answer: currentA.join(' ').trim() });
        }
        currentQ = (boldQuestionMatch ? boldQuestionMatch[1] : headingMatch ? headingMatch[1] : line)
          .replace(/^\*\*(Q:\s*)?|\*\*$/g, '')
          .trim();
        currentA = [];
      } else if (currentQ && line && !line.startsWith('#')) {
        const cleanLine = line.replace(/^\*\*(A:\s*)?|\*\*$/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
        if (cleanLine) currentA.push(cleanLine);
      }
    }
    if (currentQ && currentA.length > 0) {
      faqItems.push({ question: currentQ, answer: currentA.join(' ').trim() });
    }
  }

  const coverAltText = (
    post.cover_image_prompt && post.cover_image_prompt.length < 125
      ? post.cover_image_prompt
      : `${post.title} - ${post.category.replace('_', ' ')} guide by Ostrune`
  ).slice(0, 124);

  const faqJsonLd =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null;

  return (
    <div className="pt-8 pb-16 sm:pt-10 sm:pb-20 min-h-[100dvh]">
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <article className="max-w-5xl mx-auto px-6 space-y-10">
        <Link
          href="/blog"
          prefetch={true}
          className="inline-flex items-center gap-2 text-xs font-mono-stats font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
        >
          <ArrowLeft size={14} />
          <span>Back to Engineering Notes</span>
        </Link>

        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-stats">
            <span className="sketch-tape text-[var(--accent-purple)]">
              {post.category.replace('_', ' ')}
            </span>
            {post.city && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] text-[var(--ink-secondary)]">
                <MapPin size={11} className="text-[var(--accent-blue)]" /> {post.city}
              </span>
            )}
            {post.target_keyword && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]">
                <Tag size={11} className="text-[var(--accent-teal)]" /> #{post.target_keyword.replace(/\s+/g, '-')}
              </span>
            )}
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-bold text-[var(--ink-primary)] tracking-tight leading-[1.12]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono-stats text-[var(--ink-muted)]">
            <Link href="/about" className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)]">
              <User size={13} className="text-[var(--accent-amber)]" /> {post.author_name || 'Ostrune Team'}
            </Link>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-[var(--accent-blue)]" /> {formattedDate}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className="text-[var(--accent-teal)]" /> {readTimeMinutes} min read
            </span>
          </div>
        </div>

        <div className="relative aspect-[1200/630] w-full rounded-[8px] overflow-hidden border-[1.5px] border-[var(--border-strong)] shadow-[6px_6px_0px_var(--border-sketch)] bg-[var(--surface-paper)]">
          <Image
            src={
              post.cover_image_url?.includes('/api/blog-banner')
                ? post.cover_image_url.slice(post.cover_image_url.indexOf('/api/blog-banner'))
                : post.cover_image_url ||
                  `/api/blog-banner?title=${encodeURIComponent(post.title)}&category=${encodeURIComponent(post.category)}&excerpt=${encodeURIComponent(post.excerpt || '')}&city=${encodeURIComponent(post.city || 'Global')}`
            }
            alt={coverAltText}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 90vw"
            className="object-contain"
          />
        </div>

        <RichArticleContent
          content={post.content}
          excerpt={post.excerpt}
          title={post.title}
          category={post.category}
          postSlug={post.slug}
        />

        <BlogEndCta category={post.category} postSlug={post.slug} postTitle={post.title} />

        {relatedPosts.length > 0 && (
          <div className="pt-8 border-t border-dashed border-[var(--border-sketch)] space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[var(--ink-primary)]">Related Guides</h3>
              <Link href="/blog" prefetch={true} className="text-xs font-mono-stats font-semibold text-[var(--accent-purple)] hover:underline">
                All Notes -&gt;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedPosts.slice(0, 2).map((rel) => (
                <div key={rel.id} className="sketch-card p-5 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <span className="font-mono-stats text-xs font-semibold uppercase text-[var(--accent-blue)]">
                      {rel.category.replace('_', ' ')}
                    </span>
                    <h4 className="font-bold text-base text-[var(--ink-primary)]">
                      <Link href={`/blog/${rel.slug}`} className="hover:text-[var(--accent-purple)] transition-colors">
                        {rel.title}
                      </Link>
                    </h4>
                  </div>
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="text-xs font-mono-stats font-semibold text-[var(--accent-purple)] inline-flex items-center gap-1 hover:underline"
                  >
                    <span>Read Guide</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
