'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Globe, ArrowRight, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import ArusythApexLogo from './ArusythApexLogo';
import { LinkedInIcon, InstagramIcon } from './SocialIcons';
import { useSiteSettings } from '@/lib/useSiteData';
import { getSiteUrl } from '@/lib/seo';

export default function Footer() {
  const siteUrl = getSiteUrl();
  const pathname = usePathname();
  const { settings } = useSiteSettings();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  // Ensure new LinkedIn company handle is always served cleanly even if legacy row cached
  const rawLinkedin = (settings.linkedin_url || '').trim();
  const linkedinUrl =
    !rawLinkedin || rawLinkedin.endsWith('/company/ostrune')
      ? 'https://linkedin.com/company/ostrune-digital'
      : rawLinkedin;

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: settings.brand_name || 'Ostrune',
    image: `${siteUrl}/logo.png`,
    '@id': siteUrl,
    url: siteUrl,
    telephone: settings.phone || '+91 8637474067',
    email: settings.email || 'arulraj8637@gmail.com',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address || 'Tiruvannamalai, Tamil Nadu, India',
      addressCountry: 'India',
    },
    sameAs: [linkedinUrl, settings.instagram_url || 'https://instagram.com/ostrune'],
    areaServed: ['India', 'Global'],
  };

  const whatsappClean = settings.whatsapp_number.replace(/[^0-9]/g, '');

  return (
    <footer className="bg-[var(--surface-card)] text-[var(--ink-secondary)] border-t-[1.5px] border-[var(--border-strong)] mt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      <div className="max-w-[1280px] mx-auto px-6 py-12 space-y-10">
        {/* Top Quick-Scope Strip */}
        <div className="p-5 sm:p-6 rounded-[8px] bg-[var(--surface-paper)] border-[1.5px] border-dashed border-[var(--border-sketch)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono-stats text-xs font-bold uppercase tracking-wider text-[var(--accent-purple)]">
              <Sparkles size={13} />
              <span>Free 12-Hour Website &amp; Search Audit</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
              Want more qualified leads from Google, AI Search (AEO/GEO), or your website?
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] text-xs font-semibold bg-[var(--accent-purple)] text-[#FFFFFF] border-[1.5px] border-[var(--border-strong)] shadow-[2px_2px_0px_var(--border-strong)] hover:brightness-95 transition-all"
            >
              <span>Request Free Audit</span>
              <ArrowRight size={14} />
            </Link>
            <a
              href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                `Hi ${settings.brand_name || 'Ostrune'}! I want a free website & search audit.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[8px] text-xs font-semibold bg-[var(--surface-card)] text-[var(--ink-primary)] border border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] transition-colors"
            >
              <WhatsAppIcon size={14} fill="currentColor" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-dashed border-[var(--border-sketch)]">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <ArusythApexLogo size={34} />
              <div>
                <span className="font-bold text-xl text-[var(--ink-primary)] tracking-tight block leading-none">
                  {settings.brand_name || 'Ostrune'}
                </span>
                <span className="font-mono-stats text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Web • Mobile • Search Growth
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-[var(--ink-secondary)]">
              Practical websites, mobile apps, and measurable search visibility (On-Page, Off-Page, Technical SEO, AEO &amp; GEO) built for ambitious businesses worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 h-9 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] text-[var(--ink-primary)] text-xs font-semibold transition-colors"
                aria-label="Ostrune Digital on LinkedIn"
              >
                <LinkedInIcon size={15} />
                <span>LinkedIn</span>
              </a>
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 h-9 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] hover:border-[var(--accent-purple)] hover:text-[var(--accent-purple)] text-[var(--ink-primary)] text-xs font-semibold transition-colors"
                  aria-label="Ostrune on Instagram"
                >
                  <InstagramIcon size={15} />
                  <span>Instagram</span>
                </a>
              )}
              <a
                href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                  `Hi ${settings.brand_name || 'Ostrune'}! I want to discuss a project.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] border border-[var(--border-strong)] flex items-center justify-center hover:brightness-95 transition-all"
                aria-label="Ostrune WhatsApp"
              >
                <WhatsAppIcon size={16} fill="white" />
              </a>
            </div>
          </div>

          {/* Studio Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono-stats font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Studio
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-[var(--accent-purple)] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[var(--accent-purple)] transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-[var(--accent-purple)] transition-colors">Case Studies</Link></li>
              <li><Link href="/student-projects" className="hover:text-[var(--accent-purple)] transition-colors">Student Projects</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--accent-purple)] transition-colors">Growth Guides</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--accent-purple)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Growth & Builds (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono-stats font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Capabilities
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/website-development" className="hover:text-[var(--accent-blue)] transition-colors">Custom Websites &amp; Stores</Link></li>
              <li><Link href="/services/website-speed-upgrade" className="hover:text-[var(--accent-blue)] transition-colors">Website Speed &amp; Vitals Upgrade</Link></li>
              <li><Link href="/services/seo-optimization" className="hover:text-[var(--accent-blue)] transition-colors">SEO, AEO &amp; GEO Growth</Link></li>
              <li><Link href="/services/app-development" className="hover:text-[var(--accent-blue)] transition-colors">iOS &amp; Android Mobile Apps</Link></li>
              <li><Link href="/services/ugc-video-ads" className="hover:text-[var(--accent-blue)] transition-colors">UGC Ads &amp; Paid Social</Link></li>
              <li><Link href="/services/sales-growth-cro" className="hover:text-[var(--accent-blue)] transition-colors">Lead Funnels &amp; CRO</Link></li>
            </ul>
          </div>

          {/* Contact Desk (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono-stats font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Global Desk
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-[var(--accent-amber)] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2 font-mono-stats text-xs">
                <Phone size={14} className="text-[var(--accent-teal)] shrink-0" />
                <a href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[var(--ink-primary)]">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 font-mono-stats text-xs break-all">
                <Mail size={14} className="text-[var(--accent-purple)] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[var(--ink-primary)]">
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & AI Index Link */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono-stats text-[var(--ink-muted)]">
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-[var(--accent-blue)]" />
            <span>Global Remote Delivery • Any Web Platform • SEO, AEO &amp; GEO Ready</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/llms.txt" className="hover:text-[var(--ink-primary)] transition-colors">
              llms.txt
            </a>
            <span>© {new Date().getFullYear()} {settings.brand_name || 'Ostrune'}.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
