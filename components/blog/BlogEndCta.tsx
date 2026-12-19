'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Award, Zap } from 'lucide-react';
import Button from '@/components/ui/Button';
import FreeAuditLeadForm from './FreeAuditLeadForm';
import { BlogCategory } from '@/types';
import { getBlogCtaConfig } from '@/lib/blogCtaConfig';
import { INITIAL_PORTFOLIO } from '@/lib/supabase/data';

interface BlogEndCtaProps {
  category: BlogCategory;
  postSlug: string;
  postTitle: string;
}

export default function BlogEndCta({ category, postSlug, postTitle }: BlogEndCtaProps) {
  const ctaConfig = getBlogCtaConfig(category);
  const matchedCaseStudy =
    INITIAL_PORTFOLIO.find((p) => p.service_type === (category as string)) || INITIAL_PORTFOLIO[0];

  return (
    <div className="my-12 sketch-offset-box p-7 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <span className="sketch-tape text-[var(--accent-purple)]">
            {ctaConfig.auditBadge}
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] leading-tight">
            {ctaConfig.auditTitle}
          </h3>
          <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
            {ctaConfig.auditDescription}
          </p>

          <div className="space-y-2.5 text-sm text-[var(--ink-secondary)]">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[var(--accent-teal)] shrink-0" />
              <span>Written audit &amp; action plan sent directly to your inbox</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[var(--accent-teal)] shrink-0" />
              <span>Direct developer feedback with zero sales pressure</span>
            </div>
          </div>

          {matchedCaseStudy && (
            <div className="p-4 rounded-[8px] bg-[var(--surface-subtle)] border border-dashed border-[var(--border-sketch)] space-y-1">
              <div className="flex items-center justify-between text-xs font-mono-stats font-bold text-[var(--accent-amber)] uppercase">
                <span className="flex items-center gap-1.5">
                  <Award size={13} /> Reference Benchmark
                </span>
                <span className="text-[var(--ink-muted)] font-normal">{matchedCaseStudy.client_name}</span>
              </div>
              <p className="text-xs font-mono-stats font-semibold text-[var(--ink-primary)]">
                &ldquo;{matchedCaseStudy.results}&rdquo;
              </p>
            </div>
          )}

          <div className="pt-1">
            <Button href={ctaConfig.serviceUrl} variant="secondary" size="sm">
              <span>{ctaConfig.ctaButtonText}</span>
              <ArrowRight size={14} />
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6 p-6 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-sketch)]">
          <div className="flex items-center gap-1.5 text-xs font-mono-stats font-bold text-[var(--accent-purple)] pb-3 mb-3 border-b border-dashed border-[var(--border-sketch)]">
            <Zap size={14} />
            <span>Submit Site for Free Audit</span>
          </div>
          <FreeAuditLeadForm category={category} postSlug={postSlug} postTitle={postTitle} compact />
        </div>
      </div>
    </div>
  );
}
