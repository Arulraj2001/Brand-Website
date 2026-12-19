'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import ArusythApexLogo from './ArusythApexLogo';
import { LinkedInIcon, TwitterXIcon, InstagramIcon } from './SocialIcons';
import { useSiteSettings } from '@/lib/useSiteData';
import { getSiteUrl } from '@/lib/seo';

export default function Footer() {
  const siteUrl = getSiteUrl();
  const pathname = usePathname();
  const { settings } = useSiteSettings();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: settings.brand_name || 'Ostrune',
    image: `${siteUrl}/logo.png`,
    '@id': siteUrl,
    url: siteUrl,
    telephone: settings.phone || '+91 8637474067',
    email: settings.email || 'arulraj8637@gmail.com',
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address || 'Tiruvannamalai, Tamil Nadu, India',
      addressCountry: 'India',
    },
    areaServed: ['India', 'Global'],
  };

  const whatsappClean = settings.whatsapp_number.replace(/[^0-9]/g, '');

  return (
    <footer className="bg-[var(--surface-paper)] text-[var(--ink-secondary)] pt-16 pb-10 border-t-[1.5px] border-dashed border-[var(--border-sketch)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-dashed border-[var(--border-sketch)]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <ArusythApexLogo size={34} />
              <span className="font-bold text-xl text-[var(--ink-primary)] tracking-tight">
                {settings.brand_name || 'Ostrune'}
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-[var(--ink-secondary)]">
              Practical full-stack web engineering, cross-platform mobile apps, and measurable search growth built directly with founders worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {settings.linkedin_url && (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-sketch)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] text-[var(--ink-primary)] flex items-center justify-center transition-colors"
                  aria-label={`${settings.brand_name || 'Ostrune'} LinkedIn`}
                >
                  <LinkedInIcon size={16} />
                </a>
              )}
              {settings.twitter_url && (
                <a
                  href={settings.twitter_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-sketch)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] flex items-center justify-center transition-colors"
                  aria-label={`${settings.brand_name || 'Ostrune'} Twitter`}
                >
                  <TwitterXIcon size={15} />
                </a>
              )}
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-sketch)] hover:border-[var(--accent-purple)] hover:text-[var(--accent-purple)] text-[var(--ink-primary)] flex items-center justify-center transition-colors"
                  aria-label={`${settings.brand_name || 'Ostrune'} Instagram`}
                >
                  <InstagramIcon size={16} />
                </a>
              )}
              <a
                href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                  `Hi ${settings.brand_name || 'Ostrune'}! I want to discuss a project.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] border border-[var(--border-strong)] flex items-center justify-center hover:brightness-95 transition-all"
                aria-label={`${settings.brand_name || 'Ostrune'} WhatsApp`}
              >
                <WhatsAppIcon size={16} fill="white" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono-stats font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Studio
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-[var(--accent-purple)] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[var(--accent-purple)] transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="hover:text-[var(--accent-purple)] transition-colors">Case Studies</Link></li>
              <li><Link href="/student-projects" className="hover:text-[var(--accent-purple)] transition-colors">Student Projects</Link></li>
              <li><Link href="/blog" className="hover:text-[var(--accent-purple)] transition-colors">Engineering Notes</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--accent-purple)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono-stats font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Capabilities
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/website-speed-upgrade" className="hover:text-[var(--accent-blue)] transition-colors">Website Speed Upgrade</Link></li>
              <li><Link href="/services/website-development" className="hover:text-[var(--accent-blue)] transition-colors">Custom Web Apps</Link></li>
              <li><Link href="/services/app-development" className="hover:text-[var(--accent-blue)] transition-colors">Mobile Apps</Link></li>
              <li><Link href="/services/seo-optimization" className="hover:text-[var(--accent-blue)] transition-colors">Technical SEO & Schema</Link></li>
              <li><Link href="/services/ugc-video-ads" className="hover:text-[var(--accent-blue)] transition-colors">UGC Video Ads</Link></li>
              <li><Link href="/services/local-business-marketing" className="hover:text-[var(--accent-blue)] transition-colors">Lead Gen Funnels</Link></li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono-stats font-bold uppercase tracking-wider text-[var(--ink-primary)]">
              Desk & Contact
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

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-stats text-[var(--ink-muted)]">
          <div className="flex items-center gap-2">
            <Globe size={14} className="text-[var(--accent-blue)]" />
            <span>Global Remote Delivery • Next.js, React, Node, Python • Shopify & WordPress</span>
          </div>
          <p>© {new Date().getFullYear()} {settings.brand_name || 'Ostrune'}. Built with care.</p>
        </div>
      </div>
    </footer>
  );
}
