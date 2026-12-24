import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import WhatsAppFloatingButton from '@/components/ui/WhatsAppFloatingButton';
import AutoLeadModal from '@/components/ui/AutoLeadModal';
import ScrollInkBar from '@/components/doodle/ScrollInkBar';
import { CurrencyProvider } from '@/components/ui/CurrencyContext';
import { ThemeProvider } from '@/components/ui/ThemeContext';
import JsonLd from '@/components/JsonLd';
import {
  organizationSchema,
  webSiteSchema,
  type JsonLdObject,
} from '@/lib/schema';
import { getSiteName, getSiteUrl, ogImageEntry, getDefaultTagline } from '@/lib/seo';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const baseUrl = getSiteUrl();
const siteName = getSiteName();
const defaultTagline = getDefaultTagline();
const GA_TRACKING_ID = 'G-54KHWP0NR5';

const defaultTitle = `${siteName} — Custom Websites, Mobile Apps & SEO / AEO / GEO`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#9B59B6',
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultTagline,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  verification: {
    google: 's2W-AWEAXVsjx5SQMYZwRd33ZraT1c0qUbM4DGmpeW4',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    title: defaultTitle,
    description: defaultTagline,
    siteName,
    images: [ogImageEntry({ title: defaultTitle, description: defaultTagline, type: 'website' })],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultTagline,
    images: [ogImageEntry({ title: defaultTitle, description: defaultTagline, type: 'website' })],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

function buildGlobalSchema(): JsonLdObject[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${baseUrl}/#professional-service`,
      name: siteName,
      url: baseUrl,
      telephone: '+91 8637474067',
      email: 'ostrune.online@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Tiruvannamalai',
        addressLocality: 'Tiruvannamalai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'India',
      },
      areaServed: ['United States', 'United Kingdom', 'Canada', 'Australia', 'India', 'Worldwide'],
      priceRange: '$$',
      image: `${baseUrl}/logo.png`,
      sameAs: [
        'https://www.linkedin.com/company/ostrune-digital/',
        'https://www.instagram.com/ostrune.digital/',
      ],
    },
    organizationSchema({
      url: baseUrl,
      name: siteName,
      logo: `${baseUrl}/logo.png`,
      description: defaultTagline,
      sameAs: [
        'https://www.linkedin.com/company/ostrune-digital/',
        'https://www.instagram.com/ostrune.digital/',
      ],
      address: {
        streetAddress: 'Tiruvannamalai',
        addressLocality: 'Tiruvannamalai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'India',
      },
      knowsAbout: [
        'Custom Business Website Development',
        'Website Speed & Core Web Vitals Optimization',
        'On-Page SEO & Technical SEO',
        'Off-Page Authority & Digital Citations',
        'Answer Engine Optimization (AEO)',
        'Generative Engine Optimization (GEO)',
        'Mobile App Development (iOS & Android)',
        'E-Commerce Storefronts & Conversion Optimization',
        'UGC Video Ads Production',
        'Meta Conversions API (CAPI)',
      ],
      areaServed: [
        'United States',
        'United Kingdom',
        'Canada',
        'Australia',
        'Germany',
        'India',
        'Worldwide',
      ],
      hasOfferCatalog: {
        name: 'Digital Product, Search Visibility & Growth Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Website Speed & Conversion Overhaul',
              url: `${baseUrl}/services/website-speed-upgrade`,
              description: 'Sub-second Core Web Vitals optimization and legacy site overhauls.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'SEO, AEO & GEO Optimization',
              url: `${baseUrl}/services/seo-optimization`,
              description: 'On-page, off-page, technical SEO, Google AI Overviews (AEO), and ChatGPT/Perplexity visibility (GEO).',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Website Development',
              url: `${baseUrl}/services/website-development`,
              description: 'Bespoke websites, portals, and Shopify/WordPress stores engineered for conversions.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile App Development',
              url: `${baseUrl}/services/app-development`,
              description: 'Cross-platform iOS and Android apps with reliable cloud backends.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'UGC Video Ads for E-Commerce',
              url: `${baseUrl}/services/ugc-video-ads`,
              description: 'Direct-response creator video ads for Meta Reels and TikTok.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Sales Growth & CRO',
              url: `${baseUrl}/services/sales-growth-cro`,
              description: 'Interactive qualification funnels and automated CRM/WhatsApp routing.',
            },
          },
        ],
      },
      contactPoint: {
        telephone: '+91 8637474067',
        contactType: 'customer service',
        email: 'ostrune.online@gmail.com',
        availableLanguage: ['English', 'Tamil'],
      },
    }),
    webSiteSchema({
      url: baseUrl,
      name: siteName,
      searchUrl: `${baseUrl}/blog?q={search_term_string}`,
    }),
  ];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--surface-primary)] text-[var(--ink-primary)] selection:bg-[var(--accent-amber)] selection:text-[#2A2A2A]">
        <JsonLd data={buildGlobalSchema()} />
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_TRACKING_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        <ThemeProvider>
          <CurrencyProvider>
            <ScrollInkBar />
            <Navbar />
            <main className="flex-1 overflow-x-hidden">{children}</main>
            <Footer />
            <WhatsAppFloatingButton />
            <AutoLeadModal />
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
