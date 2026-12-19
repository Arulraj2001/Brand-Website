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

const defaultTitle = `${siteName} — Custom Web Engineering, Mobile Apps & Technical SEO`;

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
    creator: '@ostrune',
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
      '@type': 'LocalBusiness',
      name: siteName,
      url: baseUrl,
      telephone: '+91 8637474067',
      email: 'arulraj8637@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Tiruvannamalai',
        addressLocality: 'Tiruvannamalai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'India',
      },
      areaServed: ['India', 'Global'],
      priceRange: '₹₹',
      image: `${baseUrl}/logo.png`,
    },
    organizationSchema({
      url: baseUrl,
      name: siteName,
      logo: `${baseUrl}/logo.png`,
      description: defaultTagline,
      sameAs: [
        'https://www.linkedin.com',
        'https://twitter.com/ostrune',
        'https://www.instagram.com',
      ],
      address: {
        streetAddress: 'Tiruvannamalai',
        addressLocality: 'Tiruvannamalai',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'India',
      },
      knowsAbout: [
        'Next.js Web Development',
        'Website Speed Optimization',
        'Core Web Vitals',
        'Technical SEO',
        'React Native App Development',
        'Supabase PostgreSQL Architecture',
        'UGC Video Ads Production',
        'Meta Conversions API (CAPI)',
        'Conversion Rate Optimization (CRO)',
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
      contactPoint: {
        telephone: '+91 8637474067',
        contactType: 'customer service',
        email: 'arulraj8637@gmail.com',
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
