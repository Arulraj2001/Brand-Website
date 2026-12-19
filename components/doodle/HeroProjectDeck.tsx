'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, Layers } from 'lucide-react';
import { PortfolioProject } from '@/types';

const SERVICE_LABEL_MAP: Record<string, string> = {
  web_dev: 'Custom Web',
  app_dev: 'Mobile App',
  website_upgrade: 'Speed Overhaul',
  seo: 'SEO & Search',
  local_business: 'Local Growth',
  meta_ads: 'Paid Growth',
  ugc_ads: 'UGC Ads',
  sales_growth: 'Conversion & CRO',
};

export default function HeroProjectDeck({ projects }: { projects: PortfolioProject[] }) {
  const ordered = [...projects].sort((a, b) => {
    const aDemo = (a.short_description || '').trim().toUpperCase() === 'DEMO' ? 1 : 0;
    const bDemo = (b.short_description || '').trim().toUpperCase() === 'DEMO' ? 1 : 0;
    return aDemo - bDemo;
  });
  const deck = ordered.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<number>(1);

  if (deck.length === 0) {
    return null;
  }

  const total = deck.length;
  const goNext = () => {
    setExitDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };
  const goPrev = () => {
    setExitDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -65 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 65 || info.velocity.x > 300) {
      goPrev();
    }
  };

  const currentProject = deck[activeIndex];
  const nextOne = deck[(activeIndex + 1) % total];
  const nextTwo = total > 2 ? deck[(activeIndex + 2) % total] : null;

  return (
    <div className="w-full max-w-[460px] mx-auto select-none">
      {/* Top Deck Bar */}
      <div className="flex items-center justify-between gap-2 mb-3 px-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono-stats font-semibold text-[var(--ink-secondary)]">
          <Layers size={14} className="text-[var(--accent-purple)]" />
          <span>Shipped Work Deck ({String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')})</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project card"
            className="w-8 h-8 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next project card"
            className="w-8 h-8 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Rummy Fanned Card Stack Stage */}
      <div className="relative h-[405px] sm:h-[420px] w-full">
        {/* Back Card #2 (Fanned right-down like a hand of cards) */}
        {nextTwo && (
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[8px] bg-[var(--surface-card)] border-[1.5px] border-[var(--border-sketch)] shadow-[var(--card-shadow)] pointer-events-none"
            style={{
              transform: 'translate(16px, 12px) rotate(4.2deg) scale(0.95)',
              zIndex: 1,
            }}
          />
        )}

        {/* Back Card #1 (Fanned left-slightly tilted) */}
        {total > 1 && nextOne && (
          <div
            aria-hidden="true"
            onClick={goNext}
            className="absolute inset-0 rounded-[8px] bg-[var(--surface-card)] border-[1.5px] border-[var(--border-sketch)] shadow-[var(--card-shadow)] cursor-pointer transition-transform hover:translate-x-[-16px]"
            style={{
              transform: 'translate(-12px, 7px) rotate(-3.2deg) scale(0.975)',
              zIndex: 2,
            }}
          />
        )}

        {/* Active Swipeable Front Card */}
        <AnimatePresence mode="popLayout" custom={exitDirection}>
          <motion.div
            key={currentProject.id}
            custom={exitDirection}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: exitDirection * 40, rotate: exitDirection * 3, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, x: -exitDirection * 120, rotate: -exitDirection * 8, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            whileDrag={{ cursor: 'grabbing', rotate: -1.5 }}
            style={{ zIndex: 5 }}
            className="absolute inset-0 sketch-offset-box p-4 sm:p-5 flex flex-col justify-between cursor-grab active:cursor-grabbing touch-pan-y"
          >
            {/* Cover Image */}
            <div className="space-y-3">
              <div className="relative h-44 sm:h-48 w-full rounded-[8px] overflow-hidden border border-[var(--border-sketch)] bg-[var(--surface-paper)]">
                <Image
                  src={currentProject.cover_image_url || '/images/hero-showcase.jpg'}
                  alt={currentProject.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, 440px"
                  className="object-cover pointer-events-none"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-[6px] bg-[var(--surface-card)]/95 border border-[var(--border-strong)] font-mono-stats text-[11px] font-semibold text-[var(--accent-purple)]">
                  {SERVICE_LABEL_MAP[currentProject.service_type] || 'Client Build'}
                </span>
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[6px] bg-[var(--surface-card)]/95 border border-[var(--border-sketch)] font-mono-stats text-[11px] text-[var(--ink-secondary)] inline-flex items-center gap-1">
                  <MapPin size={10} className="text-[var(--accent-blue)]" />
                  {currentProject.client_location || currentProject.client_city || 'Global'}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-lg font-bold text-[var(--ink-primary)] leading-snug line-clamp-1">
                  {currentProject.title}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] line-clamp-2 leading-relaxed">
                  {currentProject.short_description}
                </p>
              </div>
            </div>

            {/* Bottom Outcome + Case Link */}
            <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] space-y-2.5">
              <div className="px-3 py-2 rounded-[6px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] text-xs font-mono-stats font-semibold text-[var(--accent-teal)] truncate">
                {currentProject.after_metric || currentProject.results}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-stats text-[var(--ink-muted)]">
                  Swipe card or tap next
                </span>
                <Link
                  href={`/portfolio/${currentProject.slug}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-purple)] hover:underline"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Card Index Dots */}
      <div className="flex items-center justify-center gap-1.5 mt-6">
        {deck.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Show project ${idx + 1}: ${p.title}`}
            onClick={() => {
              setExitDirection(idx >= activeIndex ? 1 : -1);
              setActiveIndex(idx);
            }}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === activeIndex
                ? 'w-6 bg-[var(--accent-purple)]'
                : 'w-2 bg-[var(--border-sketch)] hover:bg-[var(--ink-muted)]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
