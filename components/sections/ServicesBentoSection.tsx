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
    tag: '01 / Custom Websites & Stores',
    title: 'Business Websites, Portals & E-Commerce Built to Convert',
    summary:
      'Custom web builds, high-converting Shopify and WordPress stores, or interactive customer portals—matched to your budget and easy for your team to manage.',
    deliverables: ['Any Platform or Custom Code', 'Mobile-First Checkout', 'Clean Integrations'],
    accent: 'var(--accent-purple)',
    spanClass: 'lg:col-span-7',
    icon: <Code2 size={20} />,
  },
  {
    slug: 'seo-optimization',
    tag: '02 / Search Dominance',
    title: 'SEO, AEO & GEO Search Growth',
    summary:
      'Rank higher on Google and get cited inside ChatGPT, Perplexity, and AI Overviews with On-Page, Off-Page, Technical SEO, and structured schema.',
    deliverables: ['On-Page & Off-Page SEO', 'AEO & GEO Citations'],
    accent: 'var(--accent-amber)',
    spanClass: 'lg:col-span-5',
    icon: <Search size={20} />,
  },
  {
    slug: 'website-speed-upgrade',
    tag: '03 / Performance Rescue',
    title: 'Legacy Website Speed & Vitals Overhaul',
    summary:
      'Eliminate sluggish 4-second mobile loads, plugin bloat, and bounce-rate drops without losing your existing search links.',
    deliverables: ['< 0.9s Mobile Speed', 'Core Web Vitals 95+'],
    accent: 'var(--accent-teal)',
    spanClass: 'lg:col-span-5',
    icon: <Gauge size={20} />,
  },
  {
    slug: 'app-development',
    tag: '04 / Web & Mobile Apps',
    title: 'iOS, Android & Custom Web Applications',
    summary:
      'Cross-platform mobile apps and SaaS dashboards launched in fast weekly sprints with secure cloud logins and real-time sync.',
    deliverables: ['iOS & Android Ready', 'Cloud Database Sync', 'App Store Launch'],
    accent: 'var(--accent-blue)',
    spanClass: 'lg:col-span-7',
    icon: <Smartphone size={20} />,
  },
  {
    slug: 'ugc-video-ads',
    tag: '05 / Acquisition Creative',
    title: 'UGC Video Ads & Meta / LinkedIn Campaigns',
    summary:
      'Problem-first creator video hooks and server-side conversion tracking built to lower acquisition cost.',
    deliverables: ['Hook Testing', 'Reels & TikTok Formats'],
    accent: 'var(--accent-red)',
    spanClass: 'lg:col-span-6',
    icon: <Video size={20} />,
  },
  {
    slug: 'sales-growth-cro',
    tag: '06 / Conversion Systems',
    title: 'Lead Qualification Funnels & CRM Routing',
    summary:
      'Turn traffic into qualified strategy calls with fast intake steps routed straight to WhatsApp and email.',
    deliverables: ['Server-Side Attribution', 'WhatsApp & CRM Alerts'],
    accent: 'var(--accent-teal)',
    spanClass: 'lg:col-span-6',
    icon: <Target size={20} />,
  },
];

export default function ServicesBentoSection() {
  return (
    <section style={{ paddingBlock: 'clamp(2.75rem, 5vw, 4.5rem)' }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <div className="space-y-2.5 max-w-2xl">
            <span className="sketch-tape text-[var(--accent-blue)]">
              <Compass size={13} />
              <span>What We Build &amp; Grow</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              Six direct ways we help your business{' '}
              <span className="relative inline-block">
                win online
                <DoodleUnderline color="var(--accent-blue)" className="absolute left-0 -bottom-2 w-full h-3" />
              </span>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)] px-4 py-2.5 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] transition-colors shrink-0"
          >
            <span>Open Interactive Service Hub</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {SERVICE_CARDS.map((card, idx) => (
            <motion.div
              key={card.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.05, ease: 'easeOut' }}
              className={card.spanClass}
            >
              <Link
                href={`/services/${card.slug}`}
                className="sketch-card p-5 sm:p-6 h-full flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-9 h-9 rounded-[8px] flex items-center justify-center border-[1.5px] bg-[var(--surface-paper)]"
                        style={{ borderColor: card.accent, color: card.accent }}
                      >
                        {card.icon}
                      </span>
                      <span className="font-mono-stats text-xs font-semibold text-[var(--ink-muted)]">
                        {card.tag}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[var(--ink-primary)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] prose-measure">
                    {card.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] flex flex-wrap gap-2">
                  {card.deliverables.map((item) => (
                    <span
                      key={item}
                      className="font-mono-stats text-xs px-2.5 py-0.5 rounded-[6px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] text-[var(--ink-secondary)]"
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
