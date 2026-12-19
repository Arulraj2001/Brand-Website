'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, GitBranch, Code2, Rocket } from 'lucide-react';
import { DoodleArrow } from '@/components/doodle/DoodleIcons';

const STEPS = [
  {
    num: '01',
    title: 'Napkin Scope',
    detail: 'We map pages, database needs, and conversion bottlenecks on one clean sheet before touching production.',
    tag: 'Day 1',
    accent: 'var(--accent-purple)',
    icon: <PenTool size={18} />,
  },
  {
    num: '02',
    title: 'Wireframe & Schema',
    detail: 'Database tables, routes, and interactive prototypes get verified so no late surprises derail the build.',
    tag: 'Days 2–3',
    accent: 'var(--accent-blue)',
    icon: <GitBranch size={18} />,
  },
  {
    num: '03',
    title: 'Focused Build Sprints',
    detail: 'Rapid design, development, and mobile speed tuning with live preview URLs shared continuously.',
    tag: 'Days 4–10',
    accent: 'var(--accent-amber)',
    icon: <Code2 size={18} />,
  },
  {
    num: '04',
    title: 'SEO / AEO QA & Launch',
    detail: 'Core Web Vitals checks, On-Page/Technical schema, AI search readiness, and full account handover.',
    tag: 'Launch',
    accent: 'var(--accent-teal)',
    icon: <Rocket size={18} />,
  },
];

export default function ProcessTimeline() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
      {STEPS.map((step, idx) => (
        <motion.div
          key={step.num}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, delay: idx * 0.1, ease: 'easeOut' }}
          className="relative"
        >
          <div className="sketch-card p-6 h-full flex flex-col justify-between gap-5">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div
                  className="w-10 h-10 rounded-[8px] flex items-center justify-center border-[1.5px] bg-[var(--surface-subtle)]"
                  style={{ borderColor: step.accent, color: step.accent }}
                >
                  {step.icon}
                </div>
                <span className="font-mono-stats text-xs font-semibold px-2.5 py-1 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--ink-secondary)]">
                  {step.tag}
                </span>
              </div>

              <div className="font-mono-stats text-xs font-bold uppercase tracking-wider" style={{ color: step.accent }}>
                Step {step.num}
              </div>
              <h3 className="text-lg font-bold text-[var(--ink-primary)]">{step.title}</h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{step.detail}</p>
            </div>

            {idx < STEPS.length - 1 && (
              <div className="hidden lg:flex justify-end pt-2">
                <DoodleArrow color={step.accent} className="w-12 h-6" />
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
