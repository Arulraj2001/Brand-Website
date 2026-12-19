'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

export interface StackCardItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  beforeNote: string;
  afterNote: string;
  accentColor: 'purple' | 'blue' | 'amber' | 'teal';
  icon: React.ReactNode;
}

const ACCENT_MAP: Record<StackCardItem['accentColor'], string> = {
  purple: 'var(--accent-purple)',
  blue: 'var(--accent-blue)',
  amber: 'var(--accent-amber)',
  teal: 'var(--accent-teal)',
};

function StackedCard({
  item,
  index,
  total,
  progress,
}: {
  item: StackCardItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, (index + 1) / total + 0.15);
  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scale = useTransform(progress, [start, end], [1, targetScale]);
  const rotate = useTransform(
    progress,
    [start, end],
    [0, index % 2 === 0 ? -0.9 : 0.9]
  );

  const accent = ACCENT_MAP[item.accentColor];
  const topOffset = 88 + index * 22;

  return (
    <div
      className="md:sticky"
      style={{ top: `${topOffset}px`, zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale, rotate }}
        className="sketch-card p-6 sm:p-8 will-change-transform origin-top"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-[8px] flex items-center justify-center border-[1.5px]"
                style={{
                  borderColor: accent,
                  color: accent,
                  backgroundColor: 'var(--surface-subtle)',
                }}
              >
                {item.icon}
              </div>
              <span
                className="font-mono-stats text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-[8px] border"
                style={{ borderColor: accent, color: accent }}
              >
                {item.tag}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
              {item.title}
            </h3>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              {item.summary}
            </p>
          </div>

          {/* Handwritten margin comparison note */}
          <div className="md:w-72 shrink-0 rounded-[8px] border border-dashed border-[var(--border-sketch)] bg-[var(--surface-subtle)] p-4 space-y-2.5">
            <div className="text-xs font-mono-stats uppercase tracking-wider text-[var(--ink-muted)]">
              Field Note #{index + 1}
            </div>
            <div className="text-xs text-[var(--accent-red)] line-through decoration-[1.5px]">
              {item.beforeNote}
            </div>
            <div className="text-sm font-semibold text-[var(--ink-primary)] flex items-start gap-2">
              <span
                className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: accent }}
              />
              <span>{item.afterNote}</span>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function StackingDeck({ items }: { items: StackCardItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 20%', 'end 80%'],
  });

  return (
    <div ref={containerRef} className="space-y-6 md:space-y-10 pb-8">
      {items.map((item, idx) => (
        <StackedCard
          key={item.id}
          item={item}
          index={idx}
          total={items.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
