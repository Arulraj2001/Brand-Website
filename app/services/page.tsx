import React from 'react';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { webPageSchema } from '@/lib/schema';
import { getOgImageUrl, getSiteUrl, getSiteName, seoRobots } from '@/lib/seo';
import ServicesInteractiveClient from './ServicesInteractiveClient';

const servicesTitle = 'Websites, Mobile Apps & SEO / AEO / GEO Services | Ostrune';
const servicesDescription =
  'Explore Ostrune capabilities: custom business websites, Shopify and WordPress stores, speed upgrades, mobile apps, On-Page/Off-Page/Technical SEO, AEO & GEO.';

export const metadata: Metadata = {
  title: { absolute: servicesTitle },
  description: servicesDescription,
  alternates: { canonical: `${getSiteUrl()}/services` },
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
        name: 'What makes Ostrune’s SEO approach different (On-Page, Off-Page, Technical, AEO & GEO)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We optimize for both traditional Google search and AI answer engines (Google AI Overviews, ChatGPT Search, Perplexity, Claude) with On-Page semantic hierarchy, Off-Page citations, sub-second Technical Core Web Vitals, Answer-First FAQ blocks (AEO), and structured JSON-LD + llms.txt indexing (GEO).',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I have to know which technology stack or CMS to pick?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. We recommend whether a custom web build, Shopify, WordPress, or Wix fits your goals and team best, and handle setup end-to-end.',
        },
      },
      {
        '@type': 'Question',
        name: 'How fast can you deliver a website upgrade or new launch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Speed and SEO rescues take 5 to 7 business days. Standard company websites launch in 7 to 14 days, and custom portals or mobile apps run in 2 to 5 week sprints.',
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={servicesIndexSchema} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServicesInteractiveClient />
    </>
  );
}
