'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, PenTool } from 'lucide-react';
import { BlogCategory } from '@/types';
import { getBlogCtaConfig } from '@/lib/blogCtaConfig';

interface BlogMidCalloutProps {
  category: BlogCategory;
  postSlug?: string;
}

function withBlogSource(url: string, postSlug?: string): string {
  if (!postSlug) return url;
  const [baseUrl, hash] = url.split('#');
  const separator = baseUrl.includes('?') ? '&' : '?';
  const trackedUrl = `${baseUrl}${separator}source=blog&post=${encodeURIComponent(postSlug)}`;
  return hash ? `${trackedUrl}#${hash}` : trackedUrl;
}

export default function BlogMidCallout({ category, postSlug }: BlogMidCalloutProps) {
  const ctaConfig = getBlogCtaConfig(category);
  const serviceUrl = withBlogSource(ctaConfig.serviceUrl, postSlug);

  return (
    <div className="my-8 p-6 rounded-[8px] border-[1.5px] border-l-4 border-[var(--border-strong)] border-l-[var(--accent-purple)] bg-[var(--surface-paper)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="sketch-tape text-[var(--accent-purple)]">
            <PenTool size={12} />
            <span>Field Note</span>
          </span>
          <span className="text-xs font-mono-stats text-[var(--ink-muted)] uppercase hidden sm:inline">
            {ctaConfig.serviceTitle}
          </span>
        </div>

        <Link
          href={serviceUrl}
          className="text-xs font-mono-stats font-semibold text-[var(--accent-purple)] inline-flex items-center gap-1 hover:underline"
        >
          <span>{ctaConfig.ctaButtonText}</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
        {ctaConfig.auditDescription}
      </p>
    </div>
  );
}
