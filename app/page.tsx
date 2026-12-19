import React from 'react';
import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import LogoMarquee from '@/components/ui/LogoMarquee';
import ServicesBentoSection from '@/components/sections/ServicesBentoSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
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
const homeTitle = `${siteName} — Custom Websites, Mobile Apps & SEO / AEO / GEO`;
const homeOgUrl = getOgImageUrl({ title: homeTitle, description: tagline, type: 'website' });

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: tagline,
  alternates: { canonical: homeUrl },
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

      {/* 1. Compact Single-Screen Hero with Rummy Swipeable Project Stack */}
      <HeroSection projects={projects} />

      {/* 2. Client Strip */}
      <LogoMarquee />

      {/* 3. Outcome-First Capabilities */}
      <ServicesBentoSection />

      {/* 4. Compact Interactive Rules Inspector */}
      <WhyChooseUsSection />

      {/* 5. Compact 4-Stage Sprint Roadmap */}
      <section
        className="border-t border-dashed border-[var(--border-sketch)]"
        style={{ paddingBlock: 'clamp(2.75rem, 5vw, 4.5rem)' }}
      >
        <div className="max-w-[1280px] mx-auto px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="sketch-tape text-[var(--accent-blue)]">Sprint Roadmap</span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink-primary)]">
                Four clear steps from brief to live launch
              </h2>
            </div>
            <p className="text-sm text-[var(--ink-secondary)] max-w-sm">
              Predictable weekly milestones across any timezone, with zero guesswork.
            </p>
          </div>

          <ProcessTimeline />
        </div>
      </section>

      {/* 6. Testimonials & Final CTA */}
      <TestimonialsCarousel testimonials={testimonials} />
      <FinalCtaSection />
    </div>
  );
}
