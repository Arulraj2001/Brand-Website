'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Smartphone, TrendingUp, Check } from 'lucide-react';

interface BlueprintTab {
  id: 'web' | 'mobile' | 'growth';
  label: string;
  icon: React.ReactNode;
  accent: string;
  sketchTitle: string;
  nodes: { step: string; title: string; detail: string }[];
  stack: string[];
  outcomeLabel: string;
  outcomeValue: string;
}

const TABS: BlueprintTab[] = [
  {
    id: 'web',
    label: 'Custom Web',
    icon: <Code2 size={15} />,
    accent: 'var(--accent-purple)',
    sketchTitle: 'Full-Stack Conversion Architecture',
    nodes: [
      { step: '01', title: 'Clean Offer Framing', detail: 'Clear headline + proof above the fold' },
      { step: '02', title: 'Next.js Edge Pages', detail: 'Sub-second load with Supabase backend' },
      { step: '03', title: 'Qualified Lead Capture', detail: 'Validated intake routed straight to WhatsApp & email' },
    ],
    stack: ['Next.js 16', 'TypeScript', 'Supabase', 'Tailwind'],
    outcomeLabel: 'Target Speed',
    outcomeValue: '< 0.9s LCP',
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    icon: <Smartphone size={15} />,
    accent: 'var(--accent-blue)',
    sketchTitle: 'Single-Codebase Cross-Platform Flow',
    nodes: [
      { step: '01', title: 'Interactive Wireframe', detail: 'Mapped screens for iOS and Android flows' },
      { step: '02', title: 'Shared API & Auth', detail: 'One PostgreSQL database + push alerts' },
      { step: '03', title: 'App Store Readiness', detail: 'Tested builds delivered every Friday' },
    ],
    stack: ['React Native', 'Expo', 'PostgreSQL', 'REST API'],
    outcomeLabel: 'Sprint Cadence',
    outcomeValue: 'Weekly Builds',
  },
  {
    id: 'growth',
    label: 'Speed & SEO',
    icon: <TrendingUp size={15} />,
    accent: 'var(--accent-teal)',
    sketchTitle: 'Search & Acquisition Diagnostics',
    nodes: [
      { step: '01', title: 'Bloat Removal', detail: 'Strip render-blocking scripts & legacy themes' },
      { step: '02', title: 'Structured JSON-LD', detail: 'Clean schema + commercial intent mapping' },
      { step: '03', title: 'Tracking Accuracy', detail: 'GA4 + server-side Meta CAPI attribution' },
    ],
    stack: ['Core Web Vitals', 'JSON-LD', 'GA4', 'Meta CAPI'],
    outcomeLabel: 'Vitals Goal',
    outcomeValue: '95+ Mobile',
  },
];

export default function SketchWhiteboardHero() {
  const [activeId, setActiveId] = useState<BlueprintTab['id']>('web');
  const active = TABS.find((t) => t.id === activeId) || TABS[0];

  return (
    <div className="sketch-offset-box p-5 sm:p-6 relative">
      {/* Margin pin header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-[var(--border-sketch)]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-red)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-amber)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-teal)]" />
          <span className="ml-1 font-mono-stats text-xs font-medium text-[var(--ink-muted)]">
            napkin_blueprint.sketch
          </span>
        </div>
        <span className="font-mono-stats text-xs font-semibold px-2.5 py-0.5 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--ink-secondary)]">
          Draft v1.0 — Click to switch
        </span>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap gap-2 mt-4">
        {TABS.map((tab) => {
          const isCurrent = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold border transition-all duration-150 cursor-pointer ${
                isCurrent
                  ? 'text-[var(--ink-primary)] border-[var(--border-strong)] bg-[var(--surface-subtle)]'
                  : 'text-[var(--ink-muted)] border-[var(--border-sketch)] hover:text-[var(--ink-primary)]'
              }`}
              style={isCurrent ? { boxShadow: `0 2px 0 ${tab.accent}` } : undefined}
            >
              <span style={{ color: isCurrent ? tab.accent : 'currentColor' }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Whiteboard Flow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="mt-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-bold text-[var(--ink-primary)]">
              {active.sketchTitle}
            </h3>
            <div className="text-right">
              <div className="text-[11px] font-mono-stats uppercase text-[var(--ink-muted)]">
                {active.outcomeLabel}
              </div>
              <div className="text-sm font-mono-stats font-bold" style={{ color: active.accent }}>
                {active.outcomeValue}
              </div>
            </div>
          </div>

          {/* Connected Sketched Nodes */}
          <div className="relative space-y-3 pl-3">
            {/* Vertical hand-drawn dashed guide */}
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-5 bottom-5 w-[2px] border-l-2 border-dashed border-[var(--border-sketch)]"
            />
            {active.nodes.map((node, idx) => (
              <motion.div
                key={node.step}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="relative flex items-start gap-3.5 pl-6"
              >
                <span
                  className="absolute left-0 top-2.5 w-4 h-4 rounded-full border-2 bg-[var(--surface-card)]"
                  style={{ borderColor: active.accent }}
                />
                <div className="flex-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-paper)] px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--ink-primary)]">{node.title}</span>
                    <span className="font-mono-stats text-[11px] font-semibold text-[var(--ink-muted)]">
                      #{node.step}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5">{node.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Tech Notes */}
          <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] text-[11px] font-mono-stats font-medium bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--ink-secondary)]"
                >
                  <Check size={11} style={{ color: active.accent }} />
                  {tech}
                </span>
              ))}
            </div>
            <span className="text-xs font-medium text-[var(--accent-amber)]">
              Direct Source Ownership
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
