'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, PenTool, Send, CheckCircle2, ShieldCheck, Clock, DollarSign } from 'lucide-react';
import { submitLead } from '@/lib/supabase/data';
import CurrencySelector from '@/components/ui/CurrencySelector';
import { useCurrency, CURRENCIES } from '@/components/ui/CurrencyContext';
import { getBudgetOptionsForCurrency } from '@/lib/budgetOptions';
import { useSiteSettings } from '@/lib/useSiteData';

export default function AutoLeadModal() {
  const pathname = usePathname();
  const { settings } = useSiteSettings();
  const { currency, rates } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const activeCurrencyConfig = CURRENCIES[currency] || CURRENCIES.USD;
  const budgetTiers = getBudgetOptionsForCurrency(currency, rates);
  const defaultPopularBudget =
    budgetTiers.find((t) => t.value.includes('Popular'))?.value || budgetTiers[3]?.value || budgetTiers[0].value;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    service_interested: '',
    budget_range: defaultPopularBudget,
    message: '',
  });

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;

    const DISMISS_KEY = 'ostrune_lead_modal_dismissed_at';
    const lastDismissed = localStorage.getItem(DISMISS_KEY);
    if (lastDismissed) {
      const elapsed = Date.now() - parseInt(lastDismissed, 10);
      if (elapsed < 24 * 60 * 60 * 1000) return;
    }

    if (sessionStorage.getItem('hasSeenLeadModal')) return;

    let triggered = false;
    const triggerModal = () => {
      if (triggered) return;
      triggered = true;
      setIsOpen(true);
      sessionStorage.setItem('hasSeenLeadModal', 'true');
      cleanup();
    };

    const timer = setTimeout(triggerModal, 32000);
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 12) triggerModal();
    };
    document.addEventListener('mouseleave', handleMouseLeave);

    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && scrollY / totalHeight >= 0.6) {
        triggerModal();
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const cleanup = () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };

    return cleanup;
  }, [pathname]);

  useEffect(() => {
    Promise.resolve().then(() => {
      setFormData((prev) => ({ ...prev, budget_range: defaultPopularBudget }));
    });
  }, [defaultPopularBudget]);

  if (pathname?.startsWith('/admin')) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.service_interested) {
      return;
    }
    setSubmitting(true);
    const result = await submitLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      country: formData.country || 'Global Remote',
      service_interested: formData.service_interested,
      budget_range: formData.budget_range,
      message: formData.message || 'Strategy Brief Modal Request',
    });
    setSubmitting(false);
    if (result.success) {
      setSubmitted(true);
      localStorage.setItem('ostrune_lead_modal_dismissed_at', Date.now().toString());
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    localStorage.setItem('ostrune_lead_modal_dismissed_at', Date.now().toString());
    sessionStorage.setItem('hasSeenLeadModal', 'true');
  };

  const whatsappClean = settings.whatsapp_number.replace(/[^0-9]/g, '');
  const inputClass =
    'w-full px-3 py-2 text-xs rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-paper)] text-[var(--ink-primary)] placeholder-[var(--ink-muted)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent-blue)] transition-colors';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-[#2A2A2A]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="relative w-full max-w-lg rounded-[8px] bg-[var(--surface-card)] border-[1.5px] border-[var(--border-strong)] shadow-[8px_8px_0px_var(--border-sketch)] overflow-hidden z-10 my-8"
          >
            <div
              className="h-1.5 w-full"
              style={{ background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-blue), var(--accent-amber))' }}
            />

            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 p-1.5 rounded-[8px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer z-20"
              aria-label="Close popup"
            >
              <X size={18} />
            </button>

            <div className="p-6 sm:p-7 space-y-5">
              {submitted ? (
                <div className="py-4 text-center space-y-4">
                  <div className="w-12 h-12 rounded-[8px] bg-[var(--accent-teal)]/15 text-[var(--accent-teal)] mx-auto flex items-center justify-center border border-[var(--accent-teal)]">
                    <CheckCircle2 size={26} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-[var(--ink-primary)]">
                      Architecture Request Received
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] max-w-sm mx-auto">
                      Our lead architect will review your brief and respond with a practical action plan.
                    </p>
                  </div>
                  {whatsappClean ? (
                    <a
                      href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent('Hi Ostrune, I just submitted a project inquiry and want to discuss the scope.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-full gap-2 px-4 py-2.5 bg-[var(--accent-teal)] text-[#FFFFFF] border-[1.5px] border-[var(--border-strong)] rounded-[8px] text-xs font-semibold hover:brightness-95 transition-all"
                    >
                      <span>Chat on WhatsApp Now</span>
                    </a>
                  ) : (
                    <a
                      href={`mailto:${settings.email || 'ostrune.online@gmail.com'}`}
                      className="inline-flex items-center justify-center w-full gap-2 px-4 py-2.5 bg-[var(--accent-teal)] text-[#FFFFFF] border-[1.5px] border-[var(--border-strong)] rounded-[8px] text-xs font-semibold hover:brightness-95 transition-all"
                    >
                      <span>Email Our Team Directly</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-5 py-2 bg-[var(--surface-subtle)] text-[var(--ink-primary)] border border-[var(--border-sketch)] rounded-[8px] text-xs font-semibold cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <span className="sketch-tape text-[var(--accent-purple)]">
                      <PenTool size={12} />
                      <span>Free Architecture &amp; Scope Review</span>
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] leading-snug">
                      Sketching a New Build or Redesign? Get a Custom Scope Plan
                    </h2>
                    <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                      Business websites on any platform, mobile apps, or complete SEO, AEO &amp; GEO search growth — get practical feedback before committing.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Johnson"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alex@company.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                          WhatsApp / Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+1 / +91 number"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                          Service Interested *
                        </label>
                        <select
                          required
                          value={formData.service_interested}
                          onChange={(e) => setFormData({ ...formData, service_interested: e.target.value })}
                          className={inputClass}
                        >
                          <option value="" disabled>Select a Service *</option>
                          <option value="Custom Website Development">Business Website or E-Commerce (Any Platform)</option>
                          <option value="Mobile App Development">Mobile App Development (iOS & Android)</option>
                          <option value="Predictable Lead Generation">B2B & E-Commerce Lead Generation</option>
                          <option value="Website Speed Upgrade">Old Website Speed & Core Web Vitals</option>
                          <option value="Technical SEO & Ads">SEO, AEO & GEO Growth + Paid Ads</option>
                        </select>
                      </div>
                    </div>

                    <div className="p-3 rounded-[8px] bg-[var(--surface-subtle)] border border-dashed border-[var(--border-sketch)] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1">
                          <DollarSign size={13} className="text-[var(--accent-amber)]" />
                          <span>Budget ({activeCurrencyConfig.code})</span>
                        </label>
                        <CurrencySelector />
                      </div>
                      <select
                        value={formData.budget_range}
                        onChange={(e) => setFormData({ ...formData, budget_range: e.target.value })}
                        className={`${inputClass} font-mono-stats font-semibold cursor-pointer`}
                      >
                        {budgetTiers.map((tier) => (
                          <option key={tier.value} value={tier.value}>
                            {tier.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 bg-[var(--accent-purple)] text-[#FFFFFF] font-semibold rounded-[8px] text-sm border-[1.5px] border-[var(--border-strong)] shadow-[3px_3px_0px_var(--border-strong)] hover:brightness-95 active:translate-y-[-1px] flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                    >
                      <span>{submitting ? 'Submitting Request...' : 'Get Free Proposal & Scope'}</span>
                      <Send size={14} />
                    </button>
                  </form>

                  <div className="pt-2 flex items-center justify-between text-xs text-[var(--ink-muted)] border-t border-dashed border-[var(--border-sketch)]">
                    <span className="flex items-center gap-1"><Clock size={12} className="text-[var(--accent-amber)]" /> Same-Day Reply</span>
                    <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-[var(--accent-blue)]" /> No Obligation</span>
                    <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-[var(--accent-teal)]" /> Direct Lead Review</span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
