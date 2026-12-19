import React from 'react';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { webPageSchema } from '@/lib/schema';
import { seoRobots, getOgImageUrl, getSiteUrl, getSiteName } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES_DETAIL_MAP, getServiceBySlug } from '@/lib/servicesData';
import Button from '@/components/ui/Button';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Clock,
  HelpCircle,
} from 'lucide-react';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(SERVICES_DETAIL_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/services/${service.slug}`;

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: canonicalUrl,
      type: 'website',
      siteName: getSiteName(),
      images: [
        {
          url: getOgImageUrl({ title: service.metaTitle, description: service.metaDescription, type: 'service' }),
          width: 1200,
          height: 630,
          alt: `${service.title} - Ostrune`,
        },
      ],
    },
    robots: seoRobots(),
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
      images: [getOgImageUrl({ title: service.metaTitle, description: service.metaDescription, type: 'service' })],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const siteUrl = getSiteUrl();

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: `${siteUrl}/services/${service.slug}` },
    ],
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    provider: { '@type': 'Organization', name: 'Ostrune', url: siteUrl },
    areaServed: 'Worldwide',
    description: service.metaDescription,
    url: `${siteUrl}/services/${service.slug}`,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)' }} className="min-h-[100dvh]">
      <JsonLd
        data={[
          webPageSchema({
            url: `${siteUrl}/services/${service.slug}`,
            name: service.title,
            description: service.metaDescription,
          }),
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="max-w-[1280px] mx-auto px-6 space-y-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-mono-stats font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Interactive Services Hub</span>
        </Link>

        <div className="max-w-3xl space-y-4">
          <span className="sketch-tape text-[var(--accent-purple)]">
            <Icon size={13} />
            <span>{service.badge}</span>
          </span>

          <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
            {service.h1}
          </h1>
          <DoodleUnderline color="var(--accent-blue)" className="w-52 h-3" />

          <p className="text-base text-[var(--ink-secondary)] prose-measure">{service.tagline}</p>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono-stats text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)]">
              <Clock size={13} className="text-[var(--accent-amber)]" /> {service.timeline}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)]">
              <CheckCircle2 size={13} className="text-[var(--accent-teal)]" /> Direct Lead Access
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)]">
              <ShieldCheck size={13} className="text-[var(--accent-blue)]" /> Full Ownership
            </span>
          </div>
        </div>

        <div className="sketch-offset-box p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-red)]/55 space-y-3">
              <h2 className="flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-red)]">
                <AlertCircle size={15} />
                <span>Bottlenecks We Remove</span>
              </h2>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                {service.painPoints.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <span className="text-[var(--accent-red)] font-bold">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-teal)]/55 space-y-3">
              <h2 className="flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-teal)]">
                <CheckCircle2 size={15} />
                <span>Deliverables &amp; Execution</span>
              </h2>
              <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                {service.auditProcess.map((ap, aIdx) => (
                  <li key={aIdx} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-[var(--accent-teal)] shrink-0 mt-0.5" />
                    <span>{ap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-[8px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] font-mono-stats text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
            Target Benchmark: {service.results}
          </div>
        </div>

        <div className="sketch-card p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <HelpCircle size={19} className="text-[var(--accent-purple)]" />
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">Direct Answers (FAQ)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] space-y-1.5">
                <h3 className="text-sm font-bold text-[var(--ink-primary)]">{faq.question}</h3>
                <p className="text-sm text-[var(--ink-secondary)]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="sketch-offset-box p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
              Want a written scope for {service.title}?
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Receive timeline, recommendations, and clear pricing directly in your inbox.
            </p>
          </div>
          <Button href="/contact" variant="primary" size="md" className="shrink-0">
            <span>Request Scope</span>
            <ArrowRight size={15} />
          </Button>
        </div>
      </div>
    </div>
  );
}
