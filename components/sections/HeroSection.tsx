'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PenTool, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import LeadFormModal from '@/components/ui/LeadFormModal';
import SketchWhiteboardHero from '@/components/doodle/SketchWhiteboardHero';
import { DoodleUnderline, DoodleArrow } from '@/components/doodle/DoodleIcons';

export default function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative min-h-[calc(100dvh-76px)] flex items-center py-12 sm:py-16 overflow-hidden">
      <div className="max-w-[1280px] w-full mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns — Asymmetric Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 sketch-tape text-[var(--accent-purple)]">
              <PenTool size={13} />
              <span>Full-Stack Product & Growth Studio</span>
            </div>

            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold tracking-tight leading-[1.12] text-[var(--ink-primary)]">
              We sketch, engineer, and ship{' '}
              <span className="relative inline-block text-[var(--accent-purple)]">
                fast web products
                <DoodleUnderline
                  color="var(--accent-purple)"
                  className="absolute left-0 -bottom-2 w-full h-4"
                />
              </span>{' '}
              that convert.
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-secondary)] prose-measure leading-relaxed">
              Long before polished mockups, clarity starts on a napkin. Ostrune works directly with founders to turn rough product ideas into sub-second Next.js websites, mobile apps, and measurable technical SEO pipelines.
            </p>

            {/* Quick Proof Points */}
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-[var(--ink-secondary)]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent-teal)]" />
                Sub-second Core Web Vitals
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent-blue)]" />
                Direct senior engineer builds
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--accent-amber)]" />
                100% source code ownership
              </span>
            </div>

            {/* Primary & Ghost CTA Pair */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setModalOpen(true)}
              >
                <span>Sketch Your Project Scope</span>
                <ArrowRight size={17} />
              </Button>

              <Button variant="secondary" size="lg" href="/portfolio">
                <span>Browse Case Studies</span>
              </Button>

              <div className="hidden xl:flex items-center gap-2 text-xs font-mono-stats text-[var(--ink-muted)] pl-1">
                <DoodleArrow className="w-12 h-7" />
                <span>Free 12-hour brief</span>
              </div>
            </div>

            {/* Bottom Margin Metric Note */}
            <div className="pt-4 border-t border-dashed border-[var(--border-sketch)] grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-xl">
              <div>
                <div className="font-mono-stats text-lg font-bold text-[var(--ink-primary)]">
                  &lt; 0.9s
                </div>
                <div className="text-xs text-[var(--ink-muted)]">Target Mobile LCP</div>
              </div>
              <div>
                <div className="font-mono-stats text-lg font-bold text-[var(--accent-teal)]">
                  95–100
                </div>
                <div className="text-xs text-[var(--ink-muted)]">PageSpeed Benchmark</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono-stats text-lg font-bold text-[var(--accent-amber)]">
                  5–14 Days
                </div>
                <div className="text-xs text-[var(--ink-muted)]">Typical First Sprint</div>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Columns — Interactive Whiteboard Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono-stats text-[var(--accent-amber)] mb-2.5 justify-end">
              <Sparkles size={13} />
              <Link href="/services" className="hover:underline">
                Interactive architecture diagram
              </Link>
            </div>
            <SketchWhiteboardHero />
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
