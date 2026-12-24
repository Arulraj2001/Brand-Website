'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  ShieldCheck,
  Info,
  DollarSign,
  MessageSquare,
} from 'lucide-react';
import CurrencySelector from '@/components/ui/CurrencySelector';
import { useCurrency } from '@/components/ui/CurrencyContext';
import { submitLead } from '@/lib/supabase/data';
import { useSiteSettings } from '@/lib/useSiteData';
import { getBudgetOptionsForCurrency } from '@/lib/budgetOptions';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';
import Button from '@/components/ui/Button';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid contact phone number'),
  country: z.string().min(2, 'Please enter your country or city'),
  service_interested: z.string().min(1, 'Please select a service'),
  budget_range: z.string().min(1, 'Please select your budget range'),
  custom_budget: z.string().optional(),
  message: z.string().optional(),
});

type LeadFormData = z.infer<typeof leadSchema>;

export default function ContactClient() {
  const { settings } = useSiteSettings();
  const { isConverted, currency, rates } = useCurrency();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [budgetSelection, setBudgetSelection] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      budget_range: '',
      service_interested: 'Website Development',
    },
  });

  const handleBudgetDropdownChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setBudgetSelection(val);
    if (val !== 'custom') {
      setValue('budget_range', val);
    } else {
      const symbol = currency === 'INR' ? '₹' : '$';
      setValue('budget_range', customAmount ? `${symbol}${customAmount}` : '');
    }
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    const cleanVal = val.replace(/^[$\u20B9]\s*/, '');
    const symbol = currency === 'INR' ? '₹' : '$';
    setValue('budget_range', cleanVal ? `${symbol}${cleanVal}` : '');
  };

  const onSubmit = async (data: LeadFormData) => {
    setSubmitting(true);
    let finalBudget = data.budget_range;
    if (budgetSelection === 'custom' && customAmount) {
      const cleanVal = customAmount.replace(/^[$\u20B9]\s*/, '');
      const symbol = currency === 'INR' ? '₹' : '$';
      finalBudget = `${symbol}${cleanVal} (Custom)`;
    }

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

  const budgetTiers = getBudgetOptionsForCurrency(currency, rates);
  const whatsappClean = settings.whatsapp_number.replace(/[^0-9]/g, '');
  const inputClass =
    'w-full px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] bg-[var(--surface-paper)] border border-[var(--border-sketch)] rounded-[8px] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent-blue)] transition-colors';

  return (
    <div style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)' }} className="min-h-[100dvh]">
      <div className="max-w-[1280px] mx-auto px-6 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl space-y-4">
          <span className="sketch-tape text-[var(--accent-purple)]">
            Start a Project
          </span>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
            Let&apos;s map your build on{' '}
            <span className="relative inline-block text-[var(--accent-purple)]">
              one clean page
              <DoodleUnderline color="var(--accent-purple)" className="absolute left-0 -bottom-2 w-full h-3" />
            </span>
          </h1>
          <p className="text-base text-[var(--ink-secondary)] prose-measure">
            Share what you are launching or upgrading. Our engineering team reviews every submission personally and replies with a practical action plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form (7 cols) */}
          <div className="lg:col-span-7 sketch-offset-box p-6 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-5"
              >
                <div className="w-14 h-14 rounded-[8px] bg-[var(--accent-teal)]/15 text-[var(--accent-teal)] border-[1.5px] border-[var(--accent-teal)] mx-auto flex items-center justify-center">
                  <CheckCircle2 size={30} />
                </div>
                <h2 className="text-2xl font-bold text-[var(--ink-primary)]">Brief Logged Successfully</h2>
                <p className="text-sm text-[var(--ink-secondary)] max-w-md mx-auto">
                  We have saved your requirements and notified our team. Expect a detailed response shortly.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  {whatsappClean ? (
                    <a
                      href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                        'Hi Ostrune! I just submitted my project brief on the contact page.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] text-sm font-semibold border-[1.5px] border-[var(--border-strong)]"
                    >
                      <WhatsAppIcon size={17} fill="white" />
                      <span>Follow up on WhatsApp</span>
                    </a>
                  ) : (
                    <a
                      href={`mailto:${settings.email || 'ostrune.online@gmail.com'}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] text-sm font-semibold border-[1.5px] border-[var(--border-strong)]"
                    >
                      <Mail size={17} />
                      <span>Email Our Team</span>
                    </a>
                  )}
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => {
                      setSubmitted(false);
                      reset();
                    }}
                  >
                    Send Another Brief
                  </Button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Full Name *
                    </label>
                    <input {...register('name')} placeholder="e.g. Sarah Chen" className={inputClass} />
                    {errors.name && (
                      <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Email Address *
                    </label>
                    <input {...register('email')} type="email" placeholder="sarah@company.com" className={inputClass} />
                    {errors.email && (
                      <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input {...register('phone')} placeholder="+1 / +91 number" className={inputClass} />
                    {errors.phone && (
                      <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                      Country / City *
                    </label>
                    <input {...register('country')} placeholder="e.g. London, UK" className={inputClass} />
                    {errors.country && (
                      <p className="text-xs font-medium text-[var(--accent-red)] mt-1">{errors.country.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                    Primary Capability Needed *
                  </label>
                  <select {...register('service_interested')} className={inputClass}>
                    <option value="Website Development">Business Website or E-Commerce Store (Any Platform)</option>
                    <option value="Old Website Upgrade">Old Website Speed &amp; Core Web Vitals Upgrade</option>
                    <option value="App Development">Mobile App Development (iOS &amp; Android)</option>
                    <option value="SEO Optimization">SEO, AEO &amp; GEO Search Growth</option>
                    <option value="UGC Ads">UGC Video Ads Production</option>
                    <option value="Meta Ads">Meta &amp; LinkedIn Ads Management</option>
                    <option value="Local Business Marketing">Local Business Growth &amp; Maps</option>
                    <option value="Sales Growth">Conversion Funnels &amp; CRO</option>
                  </select>
                </div>

                <div className="p-4 rounded-[8px] bg-[var(--surface-subtle)] border border-dashed border-[var(--border-sketch)] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                      <DollarSign size={14} className="text-[var(--accent-amber)]" />
                      <span>Estimated Budget ({currency}) *</span>
                    </label>
                    <CurrencySelector />
                  </div>

                  <select
                    value={budgetSelection}
                    onChange={handleBudgetDropdownChange}
                    className={`${inputClass} font-mono-stats font-semibold cursor-pointer`}
                  >
                    <option value="" disabled>Select an estimated budget range...</option>
                    {budgetTiers.map((tier) => (
                      <option key={tier.value} value={tier.value}>
                        {tier.label}
                      </option>
                    ))}
                    <option value="custom">Enter Custom Budget Amount...</option>
                  </select>

                  {budgetSelection === 'custom' && (
                    <input
                      type="text"
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      placeholder="Enter amount e.g. 1500"
                      className={`${inputClass} font-mono-stats`}
                    />
                  )}

                  {isConverted && (
                    <p className="text-xs text-[var(--ink-secondary)] flex items-center gap-1.5">
                      <Info size={13} className="text-[var(--accent-blue)] shrink-0" />
                      <span>Converted live for convenience; standard quotes are billed in USD or INR.</span>
                    </p>
                  )}

                  {errors.budget_range && (
                    <p className="text-xs font-medium text-[var(--accent-red)]">{errors.budget_range.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
                    Project Notes / Existing URL (Optional)
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    placeholder="Briefly describe what you want built, current pain points, or target launch date..."
                    className={inputClass}
                  />
                </div>

                <Button type="submit" disabled={submitting} variant="primary" size="lg" className="w-full">
                  <Send size={16} />
                  <span>{submitting ? 'Sending Brief...' : 'Send Scope Request'}</span>
                </Button>
              </form>
            )}
          </div>

          {/* Right Direct Desk Margin Notes (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sketch-card p-6 space-y-5">
              <div className="font-mono-stats text-xs font-bold uppercase tracking-wider text-[var(--accent-teal)]">
                Direct Engineering Desk
              </div>
              <div className="space-y-4 text-sm">
                {settings.phone && (
                  <div className="flex items-start gap-3">
                    <Phone size={17} className="text-[var(--accent-purple)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[var(--ink-primary)]">Phone / WhatsApp</div>
                      <a
                        href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                        className="font-mono-stats text-xs text-[var(--ink-secondary)] hover:underline"
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Mail size={17} className="text-[var(--accent-blue)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--ink-primary)]">Email</div>
                    <a
                      href={`mailto:${settings.email}`}
                      className="font-mono-stats text-xs text-[var(--ink-secondary)] hover:underline break-all"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={17} className="text-[var(--accent-amber)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[var(--ink-primary)]">Studio Base</div>
                    <div className="text-xs text-[var(--ink-secondary)]">{settings.address}</div>
                  </div>
                </div>
              </div>

              {whatsappClean ? (
                <a
                  href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                    `Hi ${settings.brand_name || 'Ostrune'}! I would like to discuss a project.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] font-semibold text-sm border-[1.5px] border-[var(--border-strong)] hover:brightness-95 transition-all"
                >
                  <MessageSquare size={16} />
                  <span>Start WhatsApp Chat</span>
                </a>
              ) : (
                <a
                  href={`mailto:${settings.email || 'ostrune.online@gmail.com'}?subject=${encodeURIComponent(
                    `Project Inquiry for ${settings.brand_name || 'Ostrune'}`
                  )}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] font-semibold text-sm border-[1.5px] border-[var(--border-strong)] hover:brightness-95 transition-all"
                >
                  <Mail size={16} />
                  <span>Email Our Engineering Desk</span>
                </a>
              )}
            </div>

            <div className="sketch-card p-6 space-y-3 border-dashed">
              <div className="flex items-center gap-2 text-xs font-mono-stats font-bold text-[var(--ink-primary)]">
                <Clock size={14} className="text-[var(--accent-amber)]" />
                <span>WHAT HAPPENS NEXT</span>
              </div>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                <li className="flex items-start gap-2">
                  <ShieldCheck size={15} className="text-[var(--accent-teal)] shrink-0 mt-0.5" />
                  <span>We review your existing site or product notes manually.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck size={15} className="text-[var(--accent-teal)] shrink-0 mt-0.5" />
                  <span>You receive a written breakdown of recommendations, sprint stages, and fixed pricing.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
