'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Code2,
  Gauge,
  Smartphone,
  Search,
  Video,
  Target,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';

interface ServiceCardSpec {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  deliverables: string[];
  accent: string;
  spanClass: string;
  icon: React.ReactNode;
}

const SERVICE_CARDS: ServiceCardSpec[] = [
  {
    slug: 'website-development',
    tag: '01 / Core Engineering',
    title: 'Custom Full-Stack Websites & Web Portals',
    summary:
      'Built cleanly with Next.js, TypeScript, React, Node, Python, or modern Shopify & WordPress setups—engineered around clear conversion flows instead of bloated templates.',
    deliverables: ['Next.js / React / Python', 'Supabase PostgreSQL', 'Clean API Integrations'],
    accent: 'var(--accent-purple)',
    spanClass: 'lg:col-span-7',
    icon: <Code2 size={20} />,
  },
  {
    slug: 'website-speed-upgrade',
    tag: '02 / Performance Rescue',
    title: 'Legacy Website Speed & Vitals Overhaul',
    summary:
      'Strip heavy scripts, slow page builders, and broken canonical tags so your existing domain hits 90+ mobile PageSpeed scores.',
    deliverables: ['Sub-Second LCP', 'Zero Plugin Bloat'],
    accent: 'var(--accent-teal)',
    spanClass: 'lg:col-span-5',
    icon: <Gauge size={20} />,
  },
  {
    slug: 'app-development',
    tag: '03 / Cross-Platform',
    title: 'iOS & Android Mobile Apps',
    summary:
      'Shared-codebase React Native and Expo apps backed by real-time APIs, authentication, and reliable Friday sprint builds.',
    deliverables: ['iOS & Android', 'Realtime Backend'],
    accent: 'var(--accent-blue)',
    spanClass: 'lg:col-span-5',
    icon: <Smartphone size={20} />,
  },
  {
    slug: 'seo-optimization',
    tag: '04 / Search Visibility',
    title: 'Technical SEO, Schema & Content Structure',
    summary:
      'Commercial keyword architecture, verified JSON-LD structured data, clean sitemaps, and search-ready service landing pages.',
    deliverables: ['JSON-LD Schema', 'Search Console Diagnostics', 'Topic Clusters'],
    accent: 'var(--accent-amber)',
    spanClass: 'lg:col-span-7',
    icon: <Search size={20} />,
  },
  {
    slug: 'ugc-video-ads',
    tag: '05 / Acquisition Creative',
    title: 'UGC Video Ads & Direct-Response Hooks',
    summary:
      'Scripted problem-solution creator clips tested for Meta and TikTok scroll retention with clean attribution.',
    deliverables: ['Hook Testing', 'Meta & TikTok Formats'],
    accent: 'var(--accent-red)',
    spanClass: 'lg:col-span-6',
    icon: <Video size={20} />,
  },
  {
    slug: 'sales-growth-cro',
    tag: '06 / Conversion Funnels',
    title: 'Meta CAPI & Lead Qualification Systems',
    summary:
      'Server-side tracking paired with lightweight qualification forms that route buyers straight to your CRM and WhatsApp.',
    deliverables: ['Meta Conversions API', 'WhatsApp & Email Alerts'],
    accent: 'var(--accent-teal)',
    spanClass: 'lg:col-span-6',
    icon: <Target size={20} />,
  },
];

export default function ServicesBentoSection() {
  return (
    <section style={{ paddingBlock: 'clamp(4rem, 8vw, 8rem)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <span className="sketch-tape text-[var(--accent-blue)]">
              <Compass size={13} />
              <span>What We Draw & Build</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              Six focused ways we turn rough ideas into{' '}
              <span className="relative inline-block">
                reliable software
                <DoodleUnderline color="var(--accent-blue)" className="absolute left-0 -bottom-2 w-full h-3" />
              </span>
            </h2>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              Every engagement combines product clarity with measurable engineering—choose a single sprint or pair development with search and acquisition.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)] px-4 py-2.5 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] transition-colors shrink-0"
          >
            <span>All 8 Capabilities</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Asymmetric 12-Column Sketch Grid (Zero 3-equal-column blocks) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SERVICE_CARDS.map((card, idx) => (
            <motion.div
              key={card.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: 'easeOut' }}
              className={card.spanClass}
            >
              <Link
                href={`/services/${card.slug}`}
                className="sketch-card p-6 sm:p-7 h-full flex flex-col justify-between gap-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-10 h-10 rounded-[8px] flex items-center justify-center border-[1.5px] bg-[var(--surface-subtle)]"
                        style={{ borderColor: card.accent, color: card.accent }}
                      >
                        {card.icon}
                      </span>
                      <span className="font-mono-stats text-xs font-semibold text-[var(--ink-muted)]">
                        {card.tag}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-secondary)] prose-measure">
                    {card.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-dashed border-[var(--border-sketch)] flex flex-wrap gap-2">
                  {card.deliverables.map((item) => (
                    <span
                      key={item}
                      className="font-mono-stats text-xs px-2.5 py-1 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--ink-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
