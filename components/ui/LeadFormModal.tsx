'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, PenTool, Send, DollarSign, ShieldCheck, Clock, Info } from 'lucide-react';
import Button from './Button';
import WhatsAppIcon from './WhatsAppIcon';
import { submitLead } from '@/lib/supabase/data';
import { useSiteSettings } from '@/lib/useSiteData';
import CurrencySelector from './CurrencySelector';
import { useCurrency } from './CurrencyContext';

const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid contact phone number'),
  country: z.string().min(2, 'Please enter your country or city'),
  service_interested: z.string().min(1, 'Please select a service'),
  budget_range: z.string().optional(),
  custom_budget: z.string().optional(),
  message: z.string().optional(),
});

type LeadFormData = z.infer<typeof leadSchema>;

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  hideBudget?: boolean;
  isStudentModal?: boolean;
}

export default function LeadFormModal({
  isOpen,
  onClose,
  defaultService = 'Website Development',
  hideBudget = false,
  isStudentModal = false,
}: LeadFormModalProps) {
  const { settings } = useSiteSettings();
  const { formatBudgetLabel, isConverted, convertAmount, currency } = useCurrency();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [budgetSelection, setBudgetSelection] = useState<string>('$50–$500');
  const [customAmount, setCustomAmount] = useState<string>('');

  const whatsappClean = settings.whatsapp_number.replace(/[^0-9]/g, '');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      service_interested: defaultService,
      budget_range: '$50–$500',
    },
  });

  const handleBudgetDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setBudgetSelection(val);
    if (val !== 'custom') {
      setValue('budget_range', val);
    } else {
      setValue('budget_range', customAmount ? `$${customAmount}` : '');
    }
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    const cleanVal = val.replace(/^\$\s*/, '');
    setValue('budget_range', cleanVal ? `$${cleanVal}` : '');
  };

  const onSubmit = async (data: LeadFormData) => {
    setSubmitting(true);

    const finalBudget = hideBudget
      ? 'Academic Guidance'
      : budgetSelection === 'custom'
      ? customAmount.trim().startsWith('$')
        ? customAmount.trim()
        : `$${customAmount.trim()}`
      : data.budget_range || '$50–$500';

    await submitLead({
      name: data.name,
      email: data.email,
      phone: data.phone,
      country: data.country,
      service_interested: data.service_interested,
      budget_range: finalBudget,
      message: data.message || '',
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setBudgetSelection('$50–$500');
    setCustomAmount('');
    reset();
    onClose();
  };

  if (!isOpen) return null;

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] bg-[var(--surface-paper)] border border-[var(--border-sketch)] rounded-[8px] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent-blue)] transition-colors';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-[#2A2A2A]/55 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[8px] bg-[var(--surface-card)] border-[1.5px] border-[var(--border-strong)] shadow-[8px_8px_0px_var(--border-sketch)] p-6 sm:p-7 space-y-5 my-auto"
        >
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 p-1.5 rounded-[8px] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-6 text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-[8px] bg-[var(--accent-teal)]/15 text-[var(--accent-teal)] flex items-center justify-center mx-auto border-[1.5px] border-[var(--accent-teal)]">
                <CheckCircle2 size={30} />
              </div>
              <h3 className="text-2xl font-bold text-[var(--ink-primary)]">Project Note Logged</h3>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-sm mx-auto">
                Your brief has been saved. Our engineering lead will review your goals and reply with a practical action plan.
              </p>
              <div className="pt-3 flex flex-col gap-2.5">
                {whatsappClean ? (
                  <a
                    href={`https://wa.me/${whatsappClean}?text=Hi!%20I%20just%20submitted%20a%20project%20inquiry%20on%20your%20website.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] text-sm font-semibold border-[1.5px] border-[var(--border-strong)] hover:brightness-95 transition-all"
                  >
                    <WhatsAppIcon size={18} fill="white" />
                    <span>Chat Directly on WhatsApp</span>
                  </a>
                ) : (
                  <a
                    href={`mailto:${settings.email || 'ostrune.online@gmail.com'}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] text-sm font-semibold border-[1.5px] border-[var(--border-strong)] hover:brightness-95 transition-all"
                  >
                    <span>Email Our Engineering Team</span>
                  </a>
                )}
                <Button onClick={handleClose} variant="secondary" size="md" className="w-full">
                  Close Window
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="sketch-tape text-[var(--accent-purple)]">
                  <PenTool size={12} />
                  <span>Project Scope Brief</span>
                </span>
                <h3 className="text-2xl font-bold text-[var(--ink-primary)]">
                  Book Strategy Call or Request a Quote
                </h3>
                <p className="text-xs text-[var(--ink-secondary)]">
                  Reviewed directly by our lead engineering team with a clear, practical response.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                    Your Name *
                  </label>
                  <input {...register('name')} placeholder="e.g. David Miller" className={inputClass} />
                  {errors.name && (
                    <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Email Address *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="david@company.com"
                      className={inputClass}
                    />
                    {errors.email && (
                      <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input {...register('phone')} placeholder="+1 (555) 234-5678" className={inputClass} />
                    {errors.phone && (
                      <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Country / City *
                    </label>
                    <input {...register('country')} placeholder="e.g. Austin, USA" className={inputClass} />
                    {errors.country && (
                      <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.country.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Service Interested *
                    </label>
                    <select {...register('service_interested')} className={inputClass}>
                      {isStudentModal ? (
                        <>
                          <option value="Student Project - Web Development">Website Engineering & Web App Project</option>
                          <option value="Student Project - Machine Learning">Machine Learning Final Year Project</option>
                          <option value="Student Project - Deep Learning">Deep Learning & Computer Vision Project</option>
                          <option value="Student Project - Custom Domain">Custom Domain & Cloud Deployment</option>
                          <option value="Student Project - IEEE Documentation">IEEE Report, Synopsis & Documentation</option>
                          <option value="Student Project - Viva PPT Deck">Viva Presentation & Slide Deck</option>
                          <option value="Student Project - MSME Certificate">MSME Registered Learnithm Certificate</option>
                          <option value="Student Project - 1-on-1 Viva Prep">1-on-1 Viva Code Walkthrough</option>
                        </>
                      ) : (
                        <>
                          <option value="Old Website Upgrade">Old Website Upgrade (Speed & SEO)</option>
                          <option value="UGC Ads">UGC Video Ads (E-Commerce)</option>
                          <option value="Website Development">Website Development</option>
                          <option value="App Development">App Development (Web & Mobile)</option>
                          <option value="SEO Optimization">SEO, AEO &amp; GEO Search Growth</option>
                          <option value="Local Business Marketing">Local Business Marketing</option>
                          <option value="Meta Ads">Meta & LinkedIn Ads</option>
                          <option value="Sales Growth">Sales Growth & Lead Gen</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                {!hideBudget && (
                  <div className="p-3.5 rounded-[8px] bg-[var(--surface-subtle)] border border-dashed border-[var(--border-sketch)] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                        <DollarSign size={14} className="text-[var(--accent-amber)]" />
                        <span>Budget Allocation (USD) *</span>
                      </label>
                      <CurrencySelector />
                    </div>

                    <select
                      value={budgetSelection}
                      onChange={handleBudgetDropdownChange}
                      className={`${inputClass} font-mono-stats font-semibold cursor-pointer`}
                    >
                      <option value="$50–$500">{formatBudgetLabel('$50–$500')} (Starter)</option>
                      <option value="$500–$1,000">{formatBudgetLabel('$500–$1,000')}</option>
                      <option value="$1,000–$3,000">{formatBudgetLabel('$1,000–$3,000')} (Popular)</option>
                      <option value="$3,000–$5,000">{formatBudgetLabel('$3,000–$5,000')} (Scale)</option>
                      <option value="$5,000+">{formatBudgetLabel('$5,000+')} (Custom System)</option>
                      <option value="custom">Enter Custom Amount (USD)...</option>
                    </select>

                    {isConverted && (
                      <p className="text-[11px] text-[var(--ink-secondary)] flex items-center gap-1.5">
                        <Info size={13} className="text-[var(--accent-blue)] shrink-0" />
                        <span>Live converted display — invoices settle in USD.</span>
                      </p>
                    )}

                    {budgetSelection === 'custom' && (
                      <div className="space-y-1.5">
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-xs font-mono-stats font-bold text-[var(--accent-purple)]">
                            USD
                          </span>
                          <input
                            type="text"
                            value={customAmount}
                            onChange={handleCustomAmountChange}
                            placeholder="e.g. 250 or 1,500"
                            className={`${inputClass} pl-12 font-mono-stats`}
                          />
                        </div>
                        {isConverted && customAmount && !isNaN(Number(customAmount.replace(/[^0-9.]/g, ''))) && (
                          <div className="text-xs font-semibold text-[var(--accent-teal)] flex items-center justify-between px-2">
                            <span>Approx. in {currency}:</span>
                            <span className="font-mono-stats">
                              {convertAmount(Number(customAmount.replace(/[^0-9.]/g, ''))).formatted} {currency}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                    Project Requirements / Current URL (Optional)
                  </label>
                  <textarea
                    {...register('message')}
                    rows={3}
                    placeholder="Share your existing URL or key deliverables..."
                    className={inputClass}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] pt-2 border-t border-dashed border-[var(--border-sketch)]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-[var(--accent-teal)]" /> Free Consultation
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} className="text-[var(--accent-amber)]" /> Same-Day Review
                  </span>
                </div>

                <Button type="submit" disabled={submitting} variant="primary" size="md" className="w-full">
                  <Send size={15} />
                  <span>{submitting ? 'Sending Brief...' : 'Submit Brief & Request Scope'}</span>
                </Button>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
