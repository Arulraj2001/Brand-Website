import React from 'react';
import Link from 'next/link';
import {
  Code2,
  Smartphone,
  Search,
  Gauge,
  MapPin,
  Target,
  Video,
  Zap,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Clock,
  ExternalLink,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { webPageSchema } from '@/lib/schema';
import { getOgImageUrl, getSiteUrl, getSiteName, seoRobots } from '@/lib/seo';
import { DoodleUnderline } from '@/components/doodle/DoodleIcons';

const servicesTitle = 'Web Development, SEO, UGC Ads & Speed Upgrades | Ostrune';
const servicesDescription =
  'Explore Ostrune\'s 8 core digital capabilities: custom web apps, legacy site overhauls, technical SEO, UGC video ads, and Meta ad management worldwide.';

export const metadata: Metadata = {
  title: {
    absolute: servicesTitle,
  },
  description: servicesDescription,
  alternates: {
    canonical: `${getSiteUrl()}/services`,
  },
  openGraph: {
    title: servicesTitle,
    description: servicesDescription,
    url: `${getSiteUrl()}/services`,
    type: 'website',
    siteName: getSiteName(),
    images: [
      {
        url: getOgImageUrl({ title: servicesTitle, description: servicesDescription, type: 'page' }),
        width: 1200,
        height: 630,
        alt: 'Ostrune Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: servicesTitle,
    description: servicesDescription,
    images: [getOgImageUrl({ title: servicesTitle, description: servicesDescription, type: 'page' })],
  },
  robots: seoRobots(),
};

const SERVICES = [
  {
    id: 'website-upgrade',
    slug: 'website-speed-upgrade',
    icon: Gauge,
    accent: 'var(--accent-teal)',
    badge: 'Performance Rescue',
    title: 'Old Website Upgrade / Speed & SEO Overhaul',
    tagline: 'Transform your sluggish legacy website into a sub-second, 95+ Core Web Vitals sales engine.',
    painPoints: [
      'Pages taking 3 to 6 seconds to load on mobile?',
      'Organic rankings slipping due to slow Core Web Vitals?',
      'Visitors leaving before the hero renders?',
    ],
    auditProcess: [
      'Core Web Vitals Audit: strip heavy plugins, uncompressed images, and render-blocking scripts.',
      'Technical SEO Cleanup: repair canonical links, missing JSON-LD schemas, and crawl traps.',
      'Clean UI Rebuild: responsive mobile-first layouts with clear CTAs.',
    ],
    results: '0.8s Avg Load Speed • 95+ Mobile Vitals • +220% Organic Leads',
  },
  {
    id: 'ugc-ads',
    slug: 'ugc-video-ads',
    icon: Video,
    accent: 'var(--accent-red)',
    badge: 'Creative Engine',
    title: 'UGC Video Ads for E-Commerce & DTC',
    tagline: 'Native creator video ad hooks structured to outperform static banners on Meta and TikTok.',
    painPoints: [
      'Rising cost-per-acquisition on static image ads?',
      'Creatives fatiguing within 5 to 7 days?',
      'Missing thumb-stopping first-3-second problem hooks?',
    ],
    auditProcess: [
      'Hook Scripting: write 5–10 native problem-solution scripts.',
      'Short-Form Cuts: deliver 15–30s vertical variations ready for Reels and TikTok.',
      'Creative Testing: iterate winning angles cleanly.',
    ],
    results: '3.5x–5.2x ROAS Range • Faster Hook Testing • Vertical 9:16 Ready',
  },
  {
    id: 'web-dev',
    slug: 'website-development',
    icon: Code2,
    accent: 'var(--accent-purple)',
    badge: 'Core Engineering & CMS',
    title: 'Website Development (Custom & CMS)',
    tagline: 'Custom Next.js & React web apps, or clean builds on Shopify, WordPress, and Wix.',
    painPoints: [
      'Need software tailored to your actual workflow instead of rigid templates?',
      'Current site hard to update or slow under mobile traffic?',
    ],
    auditProcess: [
      'Right-fit stack: Next.js, TypeScript, Node, Python, Shopify, WordPress, or Wix.',
      'Sub-second layout performance paired with clean conversion forms.',
    ],
    results: '99.9% Uptime • Sub-Second Page Speeds • Full Source Ownership',
  },
  {
    id: 'app-dev',
    slug: 'app-development',
    icon: Smartphone,
    accent: 'var(--accent-blue)',
    badge: 'Web & Mobile Apps',
    title: 'App Development',
    tagline: 'Full-stack web applications and iOS / Android mobile builds backed by cloud databases.',
    painPoints: [
      'High agency quotes slowing down your MVP launch?',
      'Need real-time database sync and reliable authentication?',
    ],
    auditProcess: [
      'React Native & Expo mobile engineering plus responsive web portals.',
      'Supabase PostgreSQL schema design and documented API routes.',
    ],
    results: 'Cross-Platform Codebase • Weekly Test Builds • Realtime Sync',
  },
  {
    id: 'seo',
    slug: 'seo-optimization',
    icon: Search,
    accent: 'var(--accent-amber)',
    badge: 'Organic Search',
    title: 'SEO Optimization',
    tagline: 'Capture commercial search rankings across English-speaking global markets.',
    painPoints: [
      'Buried on page 3 for buyer-intent queries?',
      'Wasting budget on low-quality backlink packages?',
    ],
    auditProcess: [
      'Commercial keyword mapping and structured content clusters.',
      'Organization, Service, and FAQ JSON-LD schema verification.',
    ],
    results: 'Technical Crawl Cleanliness • Schema Verified • Compounding Traffic',
  },
  {
    id: 'local-business',
    slug: 'local-business-marketing',
    icon: MapPin,
    accent: 'var(--accent-teal)',
    badge: 'Local Maps',
    title: 'Local Business Marketing',
    tagline: 'Strengthen Google Map pack visibility and turn local searches into booked calls.',
    painPoints: [
      'Competitors outranking you in local map packs?',
      'Inconsistent NAP citations across directories?',
    ],
    auditProcess: [
      'Google Business Profile category and media optimization.',
      'Local landing pages and customer review collection flows.',
    ],
    results: 'Local Map Visibility • Higher Call Intent • Clean Citations',
  },
  {
    id: 'meta-ads',
    slug: 'meta-ads',
    icon: Target,
    accent: 'var(--accent-purple)',
    badge: 'Paid Acquisition',
    title: 'Meta & LinkedIn Ads',
    tagline: 'Structured paid social acquisition backed by server-side conversion tracking.',
    painPoints: [
      'Unreliable attribution after browser privacy updates?',
      'Missing Meta Conversions API (CAPI) event deduplication?',
    ],
    auditProcess: [
      'Server-side Meta CAPI pixel setup and event verification.',
      'Direct-response ad copy and retargeting sequences.',
    ],
    results: 'Clean Attribution • Retargeting Funnels • Controlled CPA',
  },
  {
    id: 'sales-growth',
    slug: 'sales-growth-cro',
    icon: Zap,
    accent: 'var(--accent-blue)',
    badge: 'CRO & Funnels',
    title: 'Sales Growth & Conversion Rate Optimization (CRO)',
    tagline: 'Convert passive visitors into qualified inquiries with clear multi-step flows.',
    painPoints: [
      'Getting traffic without qualified form submissions?',
      'Slow manual follow-up losing warm leads?',
    ],
    auditProcess: [
      'Clear interactive qualification forms with zero visual clutter.',
      'Instant email & WhatsApp lead routing alerts.',
    ],
    results: 'Higher Lead Quality • Instant Notifications • Lower Bounce Rate',
  },
];

export default function ServicesPage() {
  const siteUrl = getSiteUrl();
  const servicesIndexSchema = [
    webPageSchema({
      url: `${siteUrl}/services`,
      name: servicesTitle,
      description: servicesDescription,
    }),
  ];
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How fast can you overhaul an old slow website?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Most website speed and SEO overhauls are completed within 5 to 7 business days, targeting sub-second load times and 90+ mobile Core Web Vitals.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you work with international clients in different time zones?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. We work with clients worldwide across North America, Europe, Middle East, and Asia-Pacific with scheduled review calls and async staging links.',
        },
      },
    ],
  };

  return (
    <div style={{ paddingBlock: 'clamp(3.5rem, 7vw, 6.5rem)' }} className="min-h-[100dvh]">
      <JsonLd data={servicesIndexSchema} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-[1280px] mx-auto px-6 space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="sketch-tape text-[var(--accent-purple)]">
            Full Capabilities Index
          </span>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
            Web engineering, mobile builds, and{' '}
            <span className="relative inline-block text-[var(--accent-purple)]">
              measurable search growth
              <DoodleUnderline color="var(--accent-purple)" className="absolute left-0 -bottom-2 w-full h-3" />
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--ink-secondary)] prose-measure">
            Pick a focused sprint or combine custom software with technical SEO and paid acquisition. Every scope ships with clean documentation and clear milestones.
          </p>

          <div className="flex flex-wrap gap-3 pt-1 text-xs font-mono-stats text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)]">
              <Clock size={13} className="text-[var(--accent-amber)]" /> Global Time-Zone Coverage
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)]">
              <CheckCircle2 size={13} className="text-[var(--accent-teal)]" /> Sub-Second Targets
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-card)]">
              <ShieldCheck size={13} className="text-[var(--accent-blue)]" /> 100% Source Ownership
            </span>
          </div>
        </div>

        {/* Service Cards */}
        <div className="space-y-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            const itemNumber = (idx + 1).toString().padStart(2, '0');

            return (
              <section
                key={service.id}
                id={service.id}
                className="sketch-card p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-dashed border-[var(--border-sketch)]">
                  <div className="flex items-start sm:items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-[8px] border-[1.5px] bg-[var(--surface-subtle)] flex items-center justify-center shrink-0"
                      style={{ borderColor: service.accent, color: service.accent }}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-stats text-xs font-bold text-[var(--ink-muted)]">
                          #{itemNumber}
                        </span>
                        <span
                          className="font-mono-stats text-xs font-semibold"
                          style={{ color: service.accent }}
                        >
                          {service.badge}
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] mt-0.5">
                        <Link href={`/services/${service.slug}`} className="hover:underline">
                          {service.title}
                        </Link>
                      </h2>
                    </div>
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] text-xs font-semibold border border-[var(--border-strong)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] transition-colors shrink-0"
                  >
                    <span>Explore Scope</span>
                    <ExternalLink size={13} />
                  </Link>
                </div>

                <p className="text-sm sm:text-base text-[var(--ink-secondary)] prose-measure">
                  {service.tagline}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-red)]/50 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-red)]">
                      <AlertCircle size={15} />
                      <span>Common Bottlenecks</span>
                    </div>
                    <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                      {service.painPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="text-[var(--accent-red)] font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-[8px] bg-[var(--surface-paper)] border border-dashed border-[var(--accent-teal)]/50 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono-stats font-bold uppercase text-[var(--accent-teal)]">
                      <CheckCircle2 size={15} />
                      <span>What Ships</span>
                    </div>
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

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs font-mono-stats">
                  <span className="px-3 py-1.5 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--ink-primary)] font-semibold">
                    {service.results}
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-purple)] hover:underline"
                  >
                    <span>View Technical Breakdown &amp; FAQs</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="sketch-offset-box p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              Ready to plan your next build?
            </h3>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Share your domain or product notes and receive a written architecture brief within 12 hours.
            </p>
          </div>
          <Button href="/contact" variant="primary" size="lg">
            <span>Request Technical Brief</span>
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
