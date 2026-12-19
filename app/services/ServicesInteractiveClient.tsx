'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ALL_SERVICES_LIST,
  type ServiceDetail,
} from '@/lib/servicesData';
import {
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Clock,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Capabilities (8)' },
  { id: 'build', label: 'Websites & Apps' },
  { id: 'search', label: 'Speed, SEO, AEO & GEO' },
  { id: 'growth', label: 'Ads & Conversion' },
] as const;

const GENERAL_FAQS = [
  {
    q: 'What makes Ostrune’s SEO approach different (On-Page, Off-Page, Technical, AEO & GEO)?',
    a: 'We optimize for both traditional Google search and AI answer engines (Google AI Overviews, ChatGPT Search, Perplexity, Claude). That includes clean On-Page semantic hierarchy, Off-Page citations and brand mentions, sub-second Technical Core Web Vitals, Answer-First FAQ blocks (AEO), and structured JSON-LD + llms.txt indexing (GEO).',
  },
  {
    q: 'Do I have to know which technology stack or CMS to pick?',
    a: 'No. Tell us your business goal, budget, and who manages updates—we recommend whether a custom build, Shopify, WordPress, or Wix fits best, and handle setup end-to-end.',
  },
  {
    q: 'How fast can you deliver a website upgrade or new launch?',
    a: 'Speed and SEO rescues take 5–7 business days. Standard company websites launch in 7–14 days, and custom portals or mobile apps run in 2–5 week sprints with live previews.',
  },
  {
    q: 'Do you work internationally across US, UK, Europe, and APAC time zones?',
    a: 'Yes. We align check-ins with your business hours and share asynchronous preview links so work progresses daily without calendar delays.',
  },
];

export default function ServicesInteractiveClient() {
  const [category, setCategory] = useState<'all' | 'build' | 'search' | 'growth'>('all');
  const [selectedSlug, setSelectedSlug] = useState<string>(ALL_SERVICES_LIST[0].slug);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const visibleServices =
    category === 'all'
      ? ALL_SERVICES_LIST
      : ALL_SERVICES_LIST.filter((s) => s.category === category);

  const activeService: ServiceDetail =
    visibleServices.find((s) => s.slug === selectedSlug) || visibleServices[0];

  const ActiveIcon = activeService.icon;

  return (
    <div style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)' }} className="space-y-14 min-h-[100dvh]">
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        {/* Compact Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <span className="sketch-tape text-[var(--accent-purple)]">
              <Sparkles size={12} />
              <span>Full Digital &amp; Search Suite</span>
            </span>
            <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
              Built for speed, visibility, and{' '}
              <span className="relative inline-block text-[var(--accent-purple)]">
                qualified leads
                <DoodleUnderline color="var(--accent-purple)" className="absolute left-0 -bottom-2 w-full h-3" />
              </span>
            </h1>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              Select any capability below to inspect problems solved, concrete deliverables, typical timelines, and benchmarks—without wading through endless walls of boxes.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Button href="/contact" variant="primary" size="md">
              <span>Request 12-Hour Scope</span>
              <ArrowRight size={15} />
            </Button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pb-3 border-b border-dashed border-[var(--border-sketch)]">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  const nextList =
                    tab.id === 'all'
                      ? ALL_SERVICES_LIST
                      : ALL_SERVICES_LIST.filter((s) => s.category === tab.id);
                  if (nextList[0]) setSelectedSlug(nextList[0].slug);
                }}
                className={`px-3.5 py-2 rounded-[8px] text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ink-primary)] text-[var(--surface-primary)] border-[var(--ink-primary)]'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--border-sketch)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Service Explorer (Zero Endless Scrolling) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Selector List (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {visibleServices.map((svc, idx) => {
              const Icon = svc.icon;
              const isSelected = svc.slug === activeService.slug;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => setSelectedSlug(svc.slug)}
                  className={`text-left p-4 rounded-[8px] border-[1.5px] transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--surface-card)] border-[var(--border-strong)] shadow-[4px_4px_0px_var(--accent-purple)]'
                      : 'bg-[var(--surface-card)]/75 border-[var(--border-sketch)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-[8px] flex items-center justify-center border shrink-0 ${
                        isSelected
                          ? 'bg-[var(--accent-purple)] text-[#FFFFFF] border-[var(--border-strong)]'
                          : 'bg-[var(--surface-paper)] text-[var(--ink-primary)] border-[var(--border-sketch)]'
                      }`}
                    >
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-stats text-[11px] text-[var(--ink-muted)]">
                        {String(idx + 1).padStart(2, '0')} • {svc.badge}
                      </div>
                      <div className="text-sm font-bold text-[var(--ink-primary)] truncate">
                        {svc.title}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    size={15}
                    className={`shrink-0 transition-transform ${
                      isSelected ? 'text-[var(--accent-purple)] translate-x-0.5' : 'text-[var(--ink-muted)]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Live Blueprint Inspector (7 Cols) */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="sketch-offset-box p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-dashed border-[var(--border-sketch)]">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-strong)] text-[var(--accent-purple)] flex items-center justify-center shrink-0">
                      <ActiveIcon size={21} />
                    </div>
                    <div>
                      <span className="font-mono-stats text-xs font-semibold uppercase text-[var(--accent-blue)]">
                        {activeService.badge}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                        {activeService.title}
                      </h2>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono-stats text-xs font-semibold px-3 py-1 rounded-[6px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] text-[var(--ink-primary)]">
                    <Clock size={12} className="text-[var(--accent-amber)]" />
                    {activeService.timeline}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                  {activeService.tagline}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-red)]/55 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono-stats font-bold uppercase text-[var(--accent-red)]">
                      <AlertCircle size={14} />
                      <span>Problems Solved</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)]">
                      {activeService.painPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[var(--accent-red)] font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-teal)]/55 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono-stats font-bold uppercase text-[var(--accent-teal)]">
                      <CheckCircle2 size={14} />
                      <span>Deliverables</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)]">
                      {activeService.auditProcess.map((ap, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-[var(--accent-teal)] shrink-0 mt-0.5" />
                          <span>{ap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] font-mono-stats text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                  Target Benchmark: {activeService.results}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button href="/contact" variant="primary" size="md">
                    <span>Request Proposal</span>
                    <ArrowRight size={15} />
                  </Button>
                  <Link
                    href={`/services/${activeService.slug}`}
                    className="text-xs font-mono-stats font-semibold text-[var(--accent-purple)] hover:underline"
                  >
                    Open Full Page &amp; FAQs -&gt;
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* GEO / AEO / SEO Citable Comparison Matrix */}
        <section className="sketch-card p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5 max-w-2xl">
            <span className="sketch-tape text-[var(--accent-teal)]">Search Framework</span>
            <h2 className="text-2xl font-bold text-[var(--ink-primary)]">
              How SEO, AEO, and GEO Work Together on Your Website
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Modern search visibility spans Google organic results, AI Overviews, and conversational engines like ChatGPT and Perplexity.
            </p>
          </div>

          <div className="overflow-x-auto border border-[var(--border-sketch)] rounded-[8px]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[var(--surface-paper)] border-b border-[var(--border-sketch)] font-mono-stats text-xs uppercase text-[var(--ink-primary)]">
                <tr>
                  <th className="py-3 px-4">Discipline</th>
                  <th className="py-3 px-4">Where Buyers Find You</th>
                  <th className="py-3 px-4">Key Ostrune Execution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-sketch)]">
                <tr>
                  <td className="py-3 px-4 font-bold text-[var(--ink-primary)]">Technical &amp; On-Page SEO</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">Google Search Top Results</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">Sub-second mobile vitals, buyer-intent pages, semantic headings, clean URLs</td>
                </tr>
                <tr className="bg-[var(--surface-paper)]/50">
                  <td className="py-3 px-4 font-bold text-[var(--ink-primary)]">Off-Page SEO</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">Google Maps &amp; Authority Mentions</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">Trusted directory citations, LinkedIn/Clutch authority, digital PR &amp; reviews</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-[var(--accent-purple)]">AEO (Answer Engine)</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">Google AI Overviews &amp; Snippets</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">Answer-first 50-word blocks, FAQPage &amp; Service JSON-LD schema wiring</td>
                </tr>
                <tr className="bg-[var(--surface-paper)]/50">
                  <td className="py-3 px-4 font-bold text-[var(--accent-teal)]">GEO (Generative Engine)</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">ChatGPT, Perplexity &amp; Claude</td>
                  <td className="py-3 px-4 text-[var(--ink-secondary)]">llms.txt index, verified entity graph, citable benchmark tables</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Compact Collapsible AEO FAQ Accordion */}
        <section className="sketch-card p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <span className="sketch-tape text-[var(--accent-amber)]">Direct Answers</span>
            <h2 className="text-2xl font-bold text-[var(--ink-primary)]">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-dashed divide-[var(--border-sketch)]">
            {GENERAL_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-[var(--ink-primary)] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[var(--ink-muted)] transition-transform ${
                        isOpen ? 'rotate-180 text-[var(--accent-purple)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[var(--ink-secondary)] prose-measure leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
