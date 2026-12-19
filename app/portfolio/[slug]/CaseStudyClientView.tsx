'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  ArrowLeft,
  ArrowRight,
  Quote,
  Building,
  AlertTriangle,
  ShieldCheck,
  TrendingUp,
  ExternalLink,
  Clock,
  Code2,
  Layers,
  Check,
  Compass,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import GalleryLightbox from '@/components/ui/GalleryLightbox';
import { PortfolioProject } from '@/types';
import { getProjectBySlug } from '@/lib/supabase/data';
import { getSiteUrl } from '@/lib/seo';

interface CaseStudyClientViewProps {
  slug: string;
  serverProject: PortfolioProject | null;
}

export default function CaseStudyClientView({
  slug,
  serverProject,
}: CaseStudyClientViewProps) {
  const siteUrl = getSiteUrl();
  const [project, setProject] = useState<PortfolioProject | null>(serverProject);
  const [loading, setLoading] = useState<boolean>(!serverProject);

  useEffect(() => {
    let active = true;

    async function loadFreshProject() {
      try {
        const fresh = await getProjectBySlug(slug);
        if (active && fresh) setProject(fresh);
      } catch {
        // fallback to serverProject
      } finally {
        if (active) setLoading(false);
      }
    }
    loadFreshProject();

    const handleUpdate = async () => {
      try {
        const fresh = await getProjectBySlug(slug);
        if (active && fresh) setProject(fresh);
      } catch {}
    };

    window.addEventListener('ostrune_portfolio_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      active = false;
      window.removeEventListener('ostrune_portfolio_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 space-y-6 min-h-[75dvh]">
        <div className="h-8 w-40 sketch-skeleton" />
        <div className="h-14 w-3/4 sketch-skeleton" />
        <div className="h-80 w-full sketch-skeleton" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-[75dvh] flex items-center justify-center px-6 py-20">
        <div className="sketch-offset-box max-w-md w-full text-center space-y-5 p-8">
          <div className="w-12 h-12 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--accent-amber)] flex items-center justify-center mx-auto">
            <Compass size={26} />
          </div>
          <h1 className="text-2xl font-bold text-[var(--ink-primary)]">Case Study Unavailable</h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            This project record may have been archived or renamed.
          </p>
          <Button href="/portfolio" variant="primary" size="md" className="w-full">
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </Button>
        </div>
      </div>
    );
  }

  const location = project.client_location || project.client_city || 'Global';
  const techStack = project.tech_stack || [];
  const deliverables = project.deliverables || [];

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${siteUrl}/portfolio` },
      { '@type': 'ListItem', position: 3, name: project.title, item: `${siteUrl}/portfolio/${project.slug}` },
    ],
  };

  return (
    <div style={{ paddingBlock: 'clamp(3.5rem, 7vw, 6.5rem)' }} className="min-h-[100dvh]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <div className="max-w-5xl mx-auto px-6 space-y-12">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-xs font-mono-stats font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to All Case Studies</span>
        </Link>

        {/* Header */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-stats">
            <span className="sketch-tape text-[var(--accent-purple)]">
              {project.service_type.replace('_', ' ')}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] text-[var(--ink-secondary)]">
              <MapPin size={12} className="text-[var(--accent-blue)]" /> {location}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] text-[var(--ink-secondary)]">
              <Building size={12} className="text-[var(--accent-amber)]" /> {project.client_name}
            </span>
            {project.project_duration && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] text-[var(--ink-secondary)]">
                <Clock size={12} className="text-[var(--accent-teal)]" /> {project.project_duration}
              </span>
            )}
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-bold text-[var(--ink-primary)] tracking-tight leading-[1.12]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[var(--ink-secondary)] prose-measure">
            {project.short_description}
          </p>

          {techStack.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-mono-stats font-semibold text-[var(--ink-muted)] inline-flex items-center gap-1">
                <Code2 size={13} className="text-[var(--accent-purple)]" /> Stack:
              </span>
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-xs font-mono-stats text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {project.live_url && (
            <div className="pt-1">
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[var(--ink-primary)] text-[var(--surface-primary)] text-xs font-semibold border border-[var(--border-strong)] hover:opacity-90 transition-opacity"
              >
                <span>Open Live Project</span>
                <ExternalLink size={13} />
              </a>
            </div>
          )}

          <div className="sketch-offset-box p-5 space-y-1">
            <div className="text-xs font-mono-stats font-bold uppercase text-[var(--accent-teal)]">
              Measured Outcome
            </div>
            <p className="text-lg sm:text-xl font-mono-stats font-bold text-[var(--ink-primary)]">
              {project.results}
            </p>
          </div>
        </div>

        {/* Before vs After */}
        {(project.before_metric || project.after_metric) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-red)]/55 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-red)]">
                <AlertTriangle size={14} />
                <span>Before Rebuild</span>
              </div>
              <p className="text-sm font-mono-stats text-[var(--ink-secondary)]">
                {project.before_metric || 'Slow mobile load speed and high checkout bounce.'}
              </p>
            </div>
            <div className="p-5 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-teal)]/55 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-teal)]">
                <TrendingUp size={14} />
                <span>After Launch</span>
              </div>
              <p className="text-sm font-mono-stats font-semibold text-[var(--ink-primary)]">
                {project.after_metric || project.results}
              </p>
            </div>
          </div>
        )}

        {/* Cover Image */}
        <div className="relative h-72 sm:h-[440px] w-full rounded-[8px] overflow-hidden border-[1.5px] border-[var(--border-strong)] shadow-[6px_6px_0px_var(--border-sketch)] bg-[var(--surface-subtle)]">
          <Image
            src={project.cover_image_url}
            alt={`${project.title} - ${project.client_name}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1000px"
            className="object-cover"
          />
        </div>

        {/* Challenge & Solution (Asymmetric 5:7 Split, zero 3-equal-columns) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 sketch-card p-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-red)]">
              <AlertTriangle size={15} />
              <span>1. The Challenge</span>
            </div>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {project.challenge_description || project.full_description}
            </p>
          </div>

          <div className="md:col-span-7 sketch-card p-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-blue)]">
              <ShieldCheck size={15} />
              <span>2. Technical Solution</span>
            </div>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed prose-measure">
              {project.solution_description ||
                'Rebuilt core routes for sub-second loading, structured data hygiene, and focused user conversion flows.'}
            </p>
          </div>
        </div>

        {/* Deliverables */}
        {deliverables.length > 0 && (
          <div className="sketch-card p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <Layers size={18} className="text-[var(--accent-purple)]" />
              <h2 className="text-xl font-bold text-[var(--ink-primary)]">Delivered Scope</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3.5 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)]"
                >
                  <Check size={15} className="text-[var(--accent-teal)] shrink-0 mt-0.5" />
                  <span className="text-sm text-[var(--ink-secondary)]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <GalleryLightbox images={project.gallery_urls || []} projectTitle={project.title} />

        {project.testimonial && (
          <div className="sketch-offset-box p-7 sm:p-9 space-y-4">
            <Quote size={26} className="text-[var(--accent-purple)]" />
            <p className="text-base sm:text-lg text-[var(--ink-primary)] leading-relaxed">
              &ldquo;{project.testimonial}&rdquo;
            </p>
            <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] flex items-center justify-between text-xs font-mono-stats">
              <span className="font-bold text-[var(--ink-primary)]">{project.client_name}</span>
              <span className="text-[var(--ink-muted)]">{location}</span>
            </div>
          </div>
        )}

        <div className="sketch-card p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-[var(--ink-primary)]">Planning a similar build?</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Send your goals and get a written scope within 12 hours.
            </p>
          </div>
          <Button href="/contact" variant="primary" size="lg">
            <span>Request Free Scope</span>
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
