'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MessageSquare } from 'lucide-react';
import Button from '@/components/ui/Button';
import LeadFormModal from '@/components/ui/LeadFormModal';
import { DoodleSpark, DoodleArrow } from '@/components/doodle/DoodleIcons';
import { useSiteSettings } from '@/lib/useSiteData';

export default function FinalCtaSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const { settings } = useSiteSettings();
  const whatsappClean = settings.whatsapp_number.replace(/[^0-9]/g, '');

  return (
    <section
      className="border-t border-dashed border-[var(--border-sketch)] bg-[var(--surface-paper)]"
      style={{ paddingBlock: 'clamp(2.5rem, 4.5vw, 4rem)' }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: 'easeOut' }}
          className="sketch-offset-box p-7 sm:p-10 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono-stats text-xs font-semibold text-[var(--accent-amber)] uppercase tracking-wider">
                <DoodleSpark className="w-5 h-5" />
                <span>Ready to sketch the next build?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
                Send your goals—get a clear project scope and growth plan.
              </h2>
              <p className="text-base text-[var(--ink-secondary)] prose-measure">
                Whether you need a fresh business website, a mobile app, higher Google and AI search visibility (SEO, AEO &amp; GEO), or a sub-second storefront rebuild, we map clear steps before you spend a dollar.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 items-stretch lg:items-end">
              <Button variant="primary" size="lg" onClick={() => setModalOpen(true)} className="w-full lg:w-auto">
                <span>Request Free Scope</span>
                <ArrowRight size={17} />
              </Button>
              {whatsappClean ? (
                <a
                  href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                    `Hi ${settings.brand_name || 'Ostrune'}! I want to plan a web or app build.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] text-sm font-semibold border-[1.5px] border-[var(--ink-muted)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors w-full lg:w-auto"
                >
                  <MessageSquare size={16} className="text-[var(--accent-teal)]" />
                  <span>Message on WhatsApp</span>
                </a>
              ) : (
                <a
                  href={`mailto:${settings.email || 'ostrune.online@gmail.com'}?subject=${encodeURIComponent(
                    `Project Scope for ${settings.brand_name || 'Ostrune'}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] text-sm font-semibold border-[1.5px] border-[var(--ink-muted)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors w-full lg:w-auto"
                >
                  <Mail size={16} className="text-[var(--accent-teal)]" />
                  <span>Email Our Team</span>
                </a>
              )}
              <div className="hidden lg:flex items-center gap-2 text-xs font-mono-stats text-[var(--ink-muted)] pt-1">
                <DoodleArrow className="w-10 h-5" />
                <span>No obligation audit</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <LeadFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="Website Development"
      />
    </section>
  );
}
