'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Clock, FileCheck, Shield, CheckCircle2, XCircle } from 'lucide-react';
import { DoodleCircle } from '@/components/doodle/DoodleIcons';

interface RuleItem {
  id: string;
  num: string;
  title: string;
  shortLabel: string;
  summary: string;
  beforeNote: string;
  afterNote: string;
  accent: string;
  icon: React.ReactNode;
}

const RULES: RuleItem[] = [
  {
    id: 'direct-builders',
    num: '01',
    shortLabel: 'Direct Builder Access',
    title: 'You talk directly to the team shipping your site',
    summary:
      'Skip account managers relaying broken notes. Every chat message, preview link, and update comes directly from the specialist building your project.',
    beforeNote: 'Multiple middlemen misunderstanding business goals',
    afterNote: 'Direct conversation with the product & SEO lead',
    accent: 'var(--accent-purple)',
    icon: <Code size={17} />,
  },
  {
    id: 'platform-fit',
    num: '02',
    shortLabel: 'Right-Fit Platforms',
    title: 'We match the platform to your goal—not a single stack',
    summary:
      'Whether your business needs a custom web portal, a high-converting Shopify or WordPress storefront, or a mobile app, we choose the cleanest long-term option.',
    beforeNote: 'Forced into complex custom code or bloated page builders',
    afterNote: 'Clean architecture engineered under 0.9s load speed',
    accent: 'var(--accent-teal)',
    icon: <Clock size={17} />,
  },
  {
    id: 'weekly-demos',
    num: '03',
    shortLabel: 'Live Weekly Previews',
    title: 'Inspect real clickable previews every few days',
    summary:
      'Instead of waiting a month in the dark, we share working staging URLs quickly so you review layout, copy, and mobile speed while changes are effortless.',
    beforeNote: 'Weeks of silence before a rigid final reveal',
    afterNote: 'Fast 5–14 day sprints with transparent milestone previews',
    accent: 'var(--accent-amber)',
    icon: <FileCheck size={17} />,
  },
  {
    id: 'full-ownership',
    num: '04',
    shortLabel: '100% Ownership',
    title: 'Your domain, your store, and your code stay yours',
    summary:
      'Every project is handed over cleanly under your accounts with clear documentation and zero proprietary vendor lock-in.',
    beforeNote: 'Agencies holding domains or code hostage on retainers',
    afterNote: 'Full ownership of domains, accounts, and source files',
    accent: 'var(--accent-blue)',
    icon: <Shield size={17} />,
  },
];

export default function WhyChooseUsSection() {
  const [selectedId, setSelectedId] = useState<string>(RULES[0].id);
  const current = RULES.find((r) => r.id === selectedId) || RULES[0];

  return (
    <section
      className="border-t border-dashed border-[var(--border-sketch)]"
      style={{ paddingBlock: 'clamp(2.75rem, 5vw, 4.5rem)' }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <span className="sketch-tape text-[var(--accent-amber)]">How We Work</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              Why founders keep{' '}
              <span className="relative inline-block px-2">
                four rules
                <DoodleCircle className="absolute -inset-x-2 -inset-y-1.5 w-[114%] h-[126%]" />
              </span>{' '}
              on their desk
            </h2>
          </div>
          <p className="text-sm text-[var(--ink-secondary)] max-w-sm">
            Click any rule to inspect how Ostrune removes traditional agency friction without endless scrolling.
          </p>
        </div>

        {/* Compact Single-Screen Interactive Tab Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 5 Cols — Rule Selector Buttons */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {RULES.map((rule) => {
              const isSelected = rule.id === selectedId;
              return (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => setSelectedId(rule.id)}
                  className={`text-left p-4 rounded-[8px] border-[1.5px] transition-all flex items-center gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--surface-card)] border-[var(--border-strong)] shadow-[4px_4px_0px_var(--border-sketch)]'
                      : 'bg-[var(--surface-paper)]/70 border-[var(--border-sketch)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-card)]'
                  }`}
                >
                  <span
                    className="w-9 h-9 rounded-[8px] flex items-center justify-center border shrink-0 bg-[var(--surface-card)]"
                    style={{
                      borderColor: isSelected ? rule.accent : 'var(--border-sketch)',
                      color: isSelected ? rule.accent : 'var(--ink-muted)',
                    }}
                  >
                    {rule.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono-stats text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                      Rule {rule.num}
                    </div>
                    <div className="text-sm font-bold text-[var(--ink-primary)] truncate">
                      {rule.shortLabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols — Interactive Inspector Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="sketch-offset-box p-6 sm:p-8 h-full flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono-stats text-xs font-bold uppercase px-2.5 py-1 rounded-[6px] border bg-[var(--surface-paper)]"
                      style={{ borderColor: current.accent, color: current.accent }}
                    >
                      Principle {current.num}
                    </span>
                    <span className="font-mono-stats text-xs text-[var(--ink-muted)]">
                      Ostrune Delivery Standard
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[var(--ink-primary)] leading-snug">
                    {current.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--ink-secondary)] prose-measure leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-dashed border-[var(--border-sketch)]">
                  <div className="p-4 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-red)]/50 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 font-mono-stats text-[11px] font-bold uppercase text-[var(--accent-red)]">
                      <XCircle size={13} /> Common Problem
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">{current.beforeNote}</p>
                  </div>

                  <div className="p-4 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-teal)]/50 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 font-mono-stats text-[11px] font-bold uppercase text-[var(--accent-teal)]">
                      <CheckCircle2 size={13} /> With Ostrune
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">{current.afterNote}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
