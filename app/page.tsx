import React from 'react';
import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import LogoMarquee from '@/components/ui/LogoMarquee';
import ServicesBentoSection from '@/components/sections/ServicesBentoSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import PortfolioPreviewSection from '@/components/sections/PortfolioPreviewSection';
import ProcessTimeline from '@/components/ui/ProcessTimeline';
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel';
import FinalCtaSection from '@/components/sections/FinalCtaSection';
import { getPortfolioProjects, getTestimonials } from '@/lib/supabase/data';
import JsonLd from '@/components/JsonLd';
import { webPageSchema, breadcrumbListSchema } from '@/lib/schema';
import {
  getDefaultTagline,
  getSiteUrl,
  getSiteName,
  getOgImageUrl,
  ogImageEntry,
  seoRobots,
  twitterMeta,
} from '@/lib/seo';

const homeUrl = getSiteUrl();
const siteName = getSiteName();
const tagline = getDefaultTagline();
const homeTitle = `${siteName} — Custom Websites, Mobile Apps & Technical SEO`;
const homeOgUrl = getOgImageUrl({ title: homeTitle, description: tagline, type: 'website' });

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: tagline,
  alternates: {
    canonical: homeUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: homeUrl,
    title: homeTitle,
    description: tagline,
    siteName,
    images: [ogImageEntry({ title: homeTitle, description: tagline, type: 'website' })],
  },
  twitter: twitterMeta(homeTitle, tagline, homeOgUrl),
  robots: seoRobots(),
};

export const revalidate = 60;

export default async function HomePage() {
  const homeSchema = [
    webPageSchema({ url: homeUrl, name: homeTitle, description: tagline }),
    breadcrumbListSchema([{ name: 'Home', item: homeUrl }]),
  ];

  const projects = await getPortfolioProjects();
  const testimonials = await getTestimonials();

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <JsonLd data={homeSchema} />

      <HeroSection />

      <LogoMarquee />

      <ServicesBentoSection />

      <WhyChooseUsSection />

      <PortfolioPreviewSection projects={projects} />

      {/* Execution Sprint Process */}
      <section
        className="border-t border-dashed border-[var(--border-sketch)] bg-[var(--surface-paper)]"
        style={{ paddingBlock: 'clamp(4rem, 8vw, 8rem)' }}
      >
        <div className="max-w-[1280px] mx-auto px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="sketch-tape text-[var(--accent-blue)]">
              Sprint Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
              Four clear stages from sketch to live URL
            </h2>
            <p className="text-base text-[var(--ink-secondary)] prose-measure">
              A disciplined four-step pipeline built for time-zone flexibility, clean commits, and rapid weekly progress.
            </p>
          </div>

          <ProcessTimeline />
        </div>
      </section>

      <TestimonialsCarousel testimonials={testimonials} />

      <FinalCtaSection />
    </div>
  );
}
