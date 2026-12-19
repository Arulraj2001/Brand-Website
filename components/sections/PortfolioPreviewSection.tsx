'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Layers } from 'lucide-react';
import { PortfolioProject } from '@/types';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';

interface PortfolioPreviewProps {
  projects: PortfolioProject[];
}

export default function PortfolioPreviewSection({ projects }: PortfolioPreviewProps) {
  const displayProjects = projects.slice(0, 3);
  if (displayProjects.length === 0) return null;

  const [leadProject, secondProject, thirdProject] = displayProjects;

  return (
    <section
      className="border-t border-dashed border-[var(--border-sketch)]"
      style={{ paddingBlock: 'clamp(4rem, 8vw, 8rem)' }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="sketch-tape text-[var(--accent-teal)]">
              <Layers size={13} />
              <span>Selected Builds</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              Measured outcomes from{' '}
              <span className="relative inline-block">
                shipped work
                <DoodleUnderline color="var(--accent-teal)" className="absolute left-0 -bottom-2 w-full h-3" />
              </span>
            </h2>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              Real web applications, e-commerce speed rebuilds, and conversion systems pulled straight from our case study database.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] transition-colors shrink-0"
          >
            <span>All Case Studies</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Asymmetric 12-Col Layout (No 3-Equal-Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Wide Case Study (7 cols) */}
          {leadProject && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <Link
                href={`/portfolio/${leadProject.slug}`}
                className="sketch-offset-box p-5 sm:p-6 h-full flex flex-col justify-between gap-5 group"
              >
                <div className="relative aspect-[16/9] w-full rounded-[8px] overflow-hidden border border-[var(--border-sketch)] bg-[var(--surface-subtle)]">
                  <Image
                    src={leadProject.cover_image_url || '/images/hero-showcase.jpg'}
                    alt={leadProject.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[var(--surface-card)]/95 border border-[var(--border-strong)] font-mono-stats text-xs font-semibold text-[var(--ink-primary)]">
                    Featured Case
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-stats text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} className="text-[var(--accent-purple)]" />
                      {leadProject.client_location || leadProject.client_city || 'Global'}
                    </span>
                    <span>{leadProject.project_duration || 'Fast Sprint'}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-purple)] transition-colors">
                    {leadProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-secondary)] prose-measure">
                    {leadProject.short_description}
                  </p>

                  {(leadProject.before_metric || leadProject.after_metric) && (
                    <div className="p-3.5 rounded-[8px] bg-[var(--surface-subtle)] border border-dashed border-[var(--border-sketch)] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {leadProject.before_metric && (
                        <div>
                          <div className="font-mono-stats uppercase text-[var(--accent-red)] font-semibold">Before</div>
                          <div className="text-[var(--ink-secondary)] mt-0.5">{leadProject.before_metric}</div>
                        </div>
                      )}
                      {leadProject.after_metric && (
                        <div>
                          <div className="font-mono-stats uppercase text-[var(--accent-teal)] font-semibold">After</div>
                          <div className="text-[var(--ink-primary)] font-semibold mt-0.5">{leadProject.after_metric}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-dashed border-[var(--border-sketch)] text-xs font-mono-stats">
                  <span className="text-[var(--ink-muted)]">
                    {(leadProject.tech_stack || []).slice(0, 3).join(' • ') || 'Full-Stack Build'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)]">
                    Read Notes <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Stacked Right Column for Cases #2 & #3 (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {[secondProject, thirdProject].filter(Boolean).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: (i + 1) * 0.1, ease: 'easeOut' }}
                className="flex-1"
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="sketch-card p-5 h-full flex flex-col justify-between gap-4 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative w-24 h-20 rounded-[8px] overflow-hidden border border-[var(--border-sketch)] shrink-0 bg-[var(--surface-subtle)]">
                      <Image
                        src={project.cover_image_url || '/images/mobile-showcase.jpg'}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-mono-stats text-[var(--ink-muted)] flex items-center gap-1">
                        <MapPin size={11} className="text-[var(--accent-blue)]" />
                        <span>{project.client_location || project.client_city || 'Global'}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-blue)] transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--ink-secondary)] line-clamp-2">
                    {project.short_description}
                  </p>

                  <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] flex items-center justify-between text-xs font-mono-stats">
                    <span className="text-[var(--accent-teal)] font-semibold truncate max-w-[75%]">
                      {project.results || project.after_metric || 'Production Deployed'}
                    </span>
                    <ArrowUpRight size={15} className="text-[var(--ink-primary)] shrink-0" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
