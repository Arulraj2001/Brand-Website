'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Globe, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { submitLead } from '@/lib/supabase/data';
import { BlogCategory } from '@/types';
import { getBlogCtaConfig } from '@/lib/blogCtaConfig';

const auditFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  website_url: z
    .string()
    .min(3, 'Please enter your website URL')
    .refine(
      (val) => /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/.*)?$/i.test(val.trim()),
      'Please enter a valid website URL (e.g., mysite.com)'
    ),
  message: z.string().optional(),
});

type AuditFormData = z.infer<typeof auditFormSchema>;

interface FreeAuditLeadFormProps {
  category: BlogCategory;
  postSlug: string;
  postTitle?: string;
  compact?: boolean;
}

export default function FreeAuditLeadForm({
  category,
  postSlug,
  postTitle,
  compact = false,
}: FreeAuditLeadFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const ctaConfig = getBlogCtaConfig(category);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AuditFormData>({
    resolver: zodResolver(auditFormSchema),
  });

  const onSubmit = async (data: AuditFormData) => {
    setSubmitting(true);
    setSubmitError(null);

    const cleanWebsiteUrl = data.website_url.trim().startsWith('http')
      ? data.website_url.trim()
      : `https://${data.website_url.trim()}`;

    const leadPayload = {
      name: data.name.trim(),
      email: data.email.trim(),
      phone: 'Not Provided (Blog Audit Request)',
      country: 'Global',
      service_interested: `${ctaConfig.serviceTitle} (Blog: ${postSlug})`,
      budget_range: 'Free Audit Request',
      message: `[Blog Source: /blog/${postSlug} | Category: ${category} | Title: "${postTitle || postSlug}"]\nWebsite URL: ${cleanWebsiteUrl}\nNote: ${data.message || 'Free audit requested via blog post CTA.'}`,
    };

    try {
      const result = await submitLead(leadPayload);
      setSubmitting(false);
      if (result.success) {
        setSubmitted(true);
        reset();
      } else {
        setSubmitError(result.message || 'Could not submit audit request. Please try again.');
      }
    } catch {
      setSubmitting(false);
      setSubmitError('An unexpected error occurred. Please try again.');
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder-[var(--ink-muted)] bg-[var(--surface-paper)] border border-[var(--border-sketch)] rounded-[8px] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent-blue)] transition-colors';

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-6 bg-[var(--surface-paper)] border border-dashed border-[var(--accent-teal)] rounded-[8px] text-center space-y-3"
      >
        <div className="w-11 h-11 rounded-[8px] bg-[var(--accent-teal)]/15 text-[var(--accent-teal)] mx-auto flex items-center justify-center border border-[var(--accent-teal)]">
          <CheckCircle2 size={22} />
        </div>
        <h4 className="text-lg font-bold text-[var(--ink-primary)]">Audit Request Received</h4>
        <p className="text-xs text-[var(--ink-secondary)] max-w-sm mx-auto">
          We will inspect your website and send a written{' '}
          <strong className="text-[var(--accent-purple)]">{ctaConfig.auditBadge.toLowerCase()}</strong> brief within 12 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-mono-stats font-semibold text-[var(--accent-purple)] hover:underline cursor-pointer"
        >
          Submit another URL
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
      {submitError && (
        <div className="p-3 rounded-[8px] border border-[var(--accent-red)] text-xs text-[var(--accent-red)] flex items-center gap-2 font-mono-stats">
          <AlertCircle size={14} className="shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'gap-3' : 'sm:grid-cols-2 gap-3.5'}`}>
        <div>
          <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
            Full Name *
          </label>
          <input {...register('name')} type="text" placeholder="e.g. Sarah Miller" className={inputClass} />
          {errors.name && (
            <p className="text-xs text-[var(--accent-red)] mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
            Work Email *
          </label>
          <input {...register('email')} type="email" placeholder="sarah@company.com" className={inputClass} />
          {errors.email && (
            <p className="text-xs text-[var(--accent-red)] mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
          Website URL *
        </label>
        <div className="relative">
          <Globe size={14} className="absolute left-3.5 top-3 text-[var(--ink-muted)]" />
          <input
            {...register('website_url')}
            type="text"
            placeholder="e.g. mycompany.com"
            className={`${inputClass} pl-9`}
          />
        </div>
        {errors.website_url && (
          <p className="text-xs text-[var(--accent-red)] mt-1">{errors.website_url.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-1">
          Main Goal or Bottleneck (Optional)
        </label>
        <textarea
          {...register('message')}
          rows={compact ? 2 : 3}
          placeholder="e.g. Slow load speed, dropping organic rank..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <Button type="submit" disabled={submitting} variant="primary" size="md" className="w-full">
        {submitting ? (
          <span>Sending Request...</span>
        ) : (
          <>
            <span>Request {ctaConfig.auditTitle.replace('Get a ', '')}</span>
            <Send size={14} />
          </>
        )}
      </Button>
      <p className="text-xs font-mono-stats text-[var(--ink-muted)] text-center">
        Free technical review • Written reply within 12 hours
      </p>
    </form>
  );
}
