'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PenTool } from 'lucide-react';
import Button from '@/components/ui/Button';
import LeadFormModal from '@/components/ui/LeadFormModal';
import HeroProjectDeck from '@/components/doodle/HeroProjectDeck';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';
import { PortfolioProject } from '@/types';

export default function HeroSection({ projects }: { projects: PortfolioProject[] }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative min-h-[calc(100dvh-76px)] flex items-center py-6 sm:py-8 overflow-hidden">
      <div className="max-w-[1280px] w-full mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 6 Columns — Tight Fit, Outcome-First Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 sketch-tape text-[var(--accent-purple)]">
              <PenTool size={13} />
              <span>Websites • Mobile Apps • SEO, AEO &amp; GEO</span>
            </div>

            <h1 className="text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold tracking-tight leading-[1.1] text-[var(--ink-primary)]">
              Websites &amp; growth systems built to{' '}
              <span className="relative inline-block text-[var(--accent-purple)]">
                rank and convert
                <DoodleUnderline
                  color="var(--accent-purple)"
                  className="absolute left-0 -bottom-2 w-full h-3.5"
                />
              </span>
              .
            </h1>

            <p className="text-base text-[var(--ink-secondary)] prose-measure leading-relaxed">
              We build high-converting websites on the platform that fits your business, launch mobile apps, and grow qualified leads through Technical, On-Page, Off-Page, AEO, and GEO search optimization.
            </p>

            {/* Concise Business Value Props */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[var(--ink-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[var(--accent-teal)]" />
                Sub-second speed on any platform
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[var(--accent-blue)]" />
                Built for Google &amp; AI search (GEO/AEO)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[var(--accent-amber)]" />
                100% client code &amp; domain ownership
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button variant="primary" size="md" onClick={() => setModalOpen(true)}>
                <span>Get Free 12-Hour Scope</span>
                <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" size="md" href="/services">
                <span>Explore Services</span>
              </Button>
            </div>

            {/* Compact Proof Metrics */}
            <div className="pt-4 border-t border-dashed border-[var(--border-sketch)] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="font-mono-stats text-lg font-bold text-[var(--ink-primary)]">&lt; 0.9s</div>
                <div className="text-xs text-[var(--ink-muted)]">Mobile Load Target</div>
              </div>
              <div>
                <div className="font-mono-stats text-lg font-bold text-[var(--accent-teal)]">95–100</div>
                <div className="text-xs text-[var(--ink-muted)]">Core Web Vitals</div>
              </div>
              <div>
                <div className="font-mono-stats text-lg font-bold text-[var(--accent-amber)]">5–14 Days</div>
                <div className="text-xs text-[var(--ink-muted)]">First Launch Sprint</div>
              </div>
            </div>
          </motion.div>

          {/* Right 6 Columns — Swipeable Rummy Project Card Stack */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <HeroProjectDeck projects={projects} />
          </motion.div>
        </div>
      </div>

      <LeadFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="Website Development"
      />
    </section>
  );
}
