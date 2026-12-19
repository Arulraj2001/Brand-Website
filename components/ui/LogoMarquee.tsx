'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useClientLogos } from '@/lib/useSiteData';

export default function LogoMarquee() {
  const { logos } = useClientLogos();
  const realLogos = (logos || []).filter((l) => l && l.name);

  if (realLogos.length === 0) {
    return null;
  }

  return (
    <section className="py-8 border-y border-dashed border-[var(--border-sketch)] bg-[var(--surface-paper)]">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <span className="font-mono-stats text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] shrink-0">
          Shipped With Partners:
        </span>

        <div className="flex flex-wrap items-center gap-3">
          {realLogos.map((logo) => {
            const inner = (
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-sketch)] hover:border-[var(--border-strong)] transition-colors">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-amber)]" />
                <span className="text-sm font-bold text-[var(--ink-primary)]">{logo.name}</span>
                {logo.category && (
                  <span className="text-xs font-mono-stats text-[var(--ink-muted)]">
                    / {logo.category}
                  </span>
                )}
                {logo.link_url && <ExternalLink size={12} className="text-[var(--ink-muted)]" />}
              </div>
            );

            return logo.link_url ? (
              <a
                key={logo.id}
                href={logo.link_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {inner}
              </a>
            ) : (
              <div key={logo.id}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
