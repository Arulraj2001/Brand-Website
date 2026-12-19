'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Layers } from 'lucide-react';
import { PortfolioProject } from '@/types';
import { getPortfolioProjects } from '@/lib/supabase/data';
import { getSiteUrl } from '@/lib/seo';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';
import Button from '@/components/ui/Button';

interface PortfolioClientProps {
  initialProjects?: PortfolioProject[];
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Work' },
  { id: 'web_dev', label: 'Custom Web' },
  { id: 'app_dev', label: 'Mobile Apps' },
  { id: 'website_upgrade', label: 'Speed Upgrades' },
  { id: 'seo', label: 'Technical SEO' },
  { id: 'ugc_ads', label: 'UGC & Paid Growth' },
];

export default function PortfolioClient({ initialProjects = [] }: PortfolioClientProps) {
  const siteUrl = getSiteUrl();
  const [projects, setProjects] = useState<PortfolioProject[]>(initialProjects);
  const [filter, setFilter] = useState<string>('all');
  const [loading, setLoading] = useState(initialProjects.length === 0);

  useEffect(() => {
    let active = true;

    async function loadData() {
      const data = await getPortfolioProjects();
      if (active) {
        setProjects(data);
        setLoading(false);
      }
    }
    loadData();

    const handleUpdate = async () => {
      const data = await getPortfolioProjects();
      if (active) setProjects(data);
    };

    window.addEventListener('ostrune_portfolio_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      active = false;
      window.removeEventListener('ostrune_portfolio_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.service_type === filter);

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${siteUrl}/portfolio` },
    ],
  };

  return (
    <div style={{ paddingBlock: 'clamp(3.5rem, 7vw, 6.5rem)' }} className="min-h-[100dvh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <span className="sketch-tape text-[var(--accent-teal)]">
              <Layers size={13} />
              <span>Shipped Case Studies</span>
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
              Measured outcomes across{' '}
              <span className="relative inline-block text-[var(--accent-purple)]">
                web, mobile, and search
                <DoodleUnderline color="var(--accent-purple)" className="absolute left-0 -bottom-2 w-full h-3" />
              </span>
            </h1>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              Every card below tracks the client problem, the technical architecture shipped, and verified before/after performance results from our live database.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Button variant="primary" size="md" href="/contact">
              <span>Request Custom Quote</span>
              <ArrowUpRight size={15} />
            </Button>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-dashed border-[var(--border-sketch)]">
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-2 rounded-[8px] text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ink-primary)] text-[var(--surface-primary)] border-[var(--ink-primary)]'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-sketch)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 h-72 sketch-skeleton" />
            <div className="md:col-span-5 h-72 sketch-skeleton" />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="sketch-card p-10 text-center space-y-4">
            <p className="text-base font-medium text-[var(--ink-secondary)]">
              No case studies found in this category yet.
            </p>
            <Button variant="secondary" size="sm" onClick={() => setFilter('all')}>
              Reset Filter
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {filteredProjects.map((project, idx) => {
              // Alternate asymmetric widths (7/5, 5/7) so we avoid 3-equal-column repetition
              const spanClass =
                idx % 4 === 0 || idx % 4 === 3 ? 'md:col-span-7' : 'md:col-span-5';

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.24) }}
                  className={spanClass}
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className={`${
                      project.is_featured ? 'sketch-offset-box' : 'sketch-card'
                    } p-5 sm:p-6 h-full flex flex-col justify-between gap-5 group`}
                  >
                    <div className="space-y-4">
                      <div className="relative aspect-[16/9] w-full rounded-[8px] overflow-hidden border border-[var(--border-sketch)] bg-[var(--surface-subtle)]">
                        <Image
                          src={project.cover_image_url || '/images/ecommerce-showcase.jpg'}
                          alt={project.title}
                          fill
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                        {project.is_featured && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[var(--surface-card)]/95 border border-[var(--border-strong)] font-mono-stats text-xs font-semibold text-[var(--accent-purple)]">
                            Featured Case
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-stats text-[var(--ink-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} className="text-[var(--accent-blue)]" />
                          {project.client_location || project.client_city || 'Global'}
                        </span>
                        <span>{project.project_duration || 'Production Build'}</span>
                      </div>

                      <h2 className="text-xl font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-purple)] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-sm text-[var(--ink-secondary)] prose-measure">
                        {project.short_description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-dashed border-[var(--border-sketch)]">
                      {project.results && (
                        <div className="text-xs font-mono-stats font-semibold text-[var(--accent-teal)]">
                          {project.results}
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs font-mono-stats text-[var(--ink-muted)]">
                        <span>{(project.tech_stack || []).slice(0, 3).join(' • ') || project.service_type}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)]">
                          Case Notes <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
