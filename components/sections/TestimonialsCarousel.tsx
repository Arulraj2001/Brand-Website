'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Testimonial } from '@/types';

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
}

export default function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const current = testimonials[activeIndex % testimonials.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section
      className="border-t border-dashed border-[var(--border-sketch)]"
      style={{ paddingBlock: 'clamp(2.5rem, 4.5vw, 4rem)' }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Intro + Pager Controls (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <span className="sketch-tape text-[var(--accent-purple)]">
              Client Margin Notes
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              What founders write after shipping with us
            </h2>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              Verified feedback logged directly in our project database after launches, speed upgrades, and conversion sprints.
            </p>

            {testimonials.length > 1 && (
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="p-2.5 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="font-mono-stats text-xs text-[var(--ink-muted)] px-2">
                  {activeIndex + 1} / {testimonials.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="p-2.5 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Right Animated Notebook Card (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id || activeIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="sketch-offset-box p-7 sm:p-9 space-y-6"
              >
                <div className="flex items-center justify-between">
                  <Quote size={28} className="text-[var(--accent-purple)]" />
                  <div className="flex items-center gap-1">
                    {Array.from({ length: current.rating || 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-[var(--accent-amber)] text-[var(--accent-amber)]"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="text-lg sm:text-xl font-medium text-[var(--ink-primary)] leading-relaxed prose-measure">
                  “{current.quote}”
                </blockquote>

                <div className="pt-4 border-t border-dashed border-[var(--border-sketch)] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-[var(--ink-primary)]">
                      {current.client_name}
                    </div>
                    <div className="text-xs font-mono-stats text-[var(--ink-muted)]">
                      {current.client_company}
                      {current.client_location || current.client_city
                        ? ` • ${current.client_location || current.client_city}`
                        : ''}
                    </div>
                  </div>
                  <span className="font-mono-stats text-xs px-2.5 py-1 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--accent-teal)] font-semibold">
                    Verified Build
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
