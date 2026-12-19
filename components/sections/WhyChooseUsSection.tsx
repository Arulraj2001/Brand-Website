'use client';

import React from 'react';
import { Code, Clock, FileCheck, Shield } from 'lucide-react';
import StackingDeck, { type StackCardItem } from '@/components/doodle/StackingDeck';
import { DoodleCircle } from '@/components/doodle/DoodleIcons';

const WHY_CARDS: StackCardItem[] = [
  {
    id: 'direct-builders',
    tag: 'Principle 01',
    title: 'You talk directly to the engineers writing your code',
    summary:
      'Traditional agencies filter every question through account managers and subcontractors. With Ostrune, your Slack, WhatsApp, and Git commits come directly from the people building your product.',
    beforeNote: 'Layers of middlemen translating requirements wrong',
    afterNote: 'Direct founder-to-engineer architecture discussions',
    accentColor: 'purple',
    icon: <Code size={18} />,
  },
  {
    id: 'sub-second-standard',
    tag: 'Principle 02',
    title: 'Built lean from day one—no heavy page-builder bloat',
    summary:
      'Slow websites quietly kill ad spend and Google rankings. We profile mobile render paths, optimize fonts and media, and keep bundle weight disciplined across every deployment.',
    beforeNote: '4.5s mobile load from stacked third-party plugins',
    afterNote: 'Clean React/Next.js builds engineered under 0.9s',
    accentColor: 'teal',
    icon: <Clock size={18} />,
  },
  {
    id: 'transparent-sprints',
    tag: 'Principle 03',
    title: 'Working staging links every week, not a surprise reveal',
    summary:
      'We start by sketching clear user flows, then push live preview URLs in short sprints so you inspect copy, layout, and mobile behavior while changes are still cheap.',
    beforeNote: 'Weeks of silence followed by rigid final mockups',
    afterNote: 'Async preview links and clear milestone sign-offs',
    accentColor: 'amber',
    icon: <FileCheck size={18} />,
  },
  {
    id: 'full-ownership',
    tag: 'Principle 04',
    title: 'Your repository, your database, zero vendor lock-in',
    summary:
      'Every project is committed to your GitHub organization, wired to your own Supabase or cloud database, and handed over with clean documentation so your future team can extend it effortlessly.',
    beforeNote: 'Proprietary retainers holding domain & code hostage',
    afterNote: '100% repository & database ownership from day one',
    accentColor: 'blue',
    icon: <Shield size={18} />,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      className="border-t border-dashed border-[var(--border-sketch)] bg-[var(--surface-paper)]"
      style={{ paddingBlock: 'clamp(4rem, 8vw, 8rem)' }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Summary Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <span className="sketch-tape text-[var(--accent-amber)]">
              How We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)] leading-tight">
              Why founders keep{' '}
              <span className="relative inline-block px-2">
                four rules
                <DoodleCircle className="absolute -inset-x-2 -inset-y-1.5 w-[114%] h-[126%]" />
              </span>{' '}
              on their whiteboard
            </h2>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              Scroll through the stack to see how our engineering workflow replaces common agency friction with clear deliverables.
            </p>
            <div className="pt-2 font-mono-stats text-xs text-[var(--ink-muted)]">
              Scroll to stack cards (01 -&gt; 04)
            </div>
          </div>

          {/* Right Scroll-Driven Stacking Cards */}
          <div className="lg:col-span-8">
            <StackingDeck items={WHY_CARDS} />
          </div>
        </div>
      </div>
    </section>
  );
}
