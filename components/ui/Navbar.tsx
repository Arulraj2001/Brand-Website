'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PhoneCall, Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import ArusythApexLogo from './ArusythApexLogo';
import { useSiteSettings } from '@/lib/useSiteData';
import { useTheme } from './ThemeContext';

export default function Navbar() {
  const { settings } = useSiteSettings();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Student Projects', href: '/student-projects' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const cleanPhoneTel = settings.phone.replace(/[^0-9+]/g, '');

  return (
    <header className="sticky top-0 left-0 right-0 z-[100] px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div
        className={`max-w-[1280px] w-full mx-auto px-4 sm:px-5 flex items-center justify-between transition-all duration-200 pointer-events-auto rounded-[8px] border-[1.5px] ${
          scrolled
            ? 'h-[60px] bg-[var(--surface-card)]/95 backdrop-blur-md border-[var(--border-strong)] shadow-[4px_4px_0px_var(--border-sketch)]'
            : 'h-[64px] bg-[var(--surface-card)]/90 backdrop-blur-sm border-[var(--border-sketch)] shadow-[0_2px_12px_rgba(42,42,42,0.06)]'
        }`}
      >
        {/* Brand Logo Left */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <ArusythApexLogo size={32} className="group-hover:-translate-y-0.5 transition-transform" />
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight text-[var(--ink-primary)]">
              {settings.brand_name || 'Ostrune'}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono-stats font-medium text-[var(--accent-teal)] px-2 py-0.5 rounded-[6px] border border-[var(--accent-teal)]/40 bg-[var(--surface-subtle)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-teal)]" />
              Open for Q1
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                prefetch={true}
                className={`relative px-3 py-1.5 text-sm rounded-[8px] transition-colors ${
                  isActive
                    ? 'font-semibold text-[var(--ink-primary)] bg-[var(--surface-subtle)]'
                    : 'font-normal text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]/70'
                }`}
              >
                {link.name}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-3 right-3 -bottom-0.5 h-[2.5px] rounded-full bg-[var(--accent-purple)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark sketchbook theme' : 'Switch to light paper theme'}
            className="p-2 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-paper)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a
            href={`tel:${cleanPhoneTel}`}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-mono-stats font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] px-2.5 py-1.5 rounded-[8px] border border-transparent hover:border-[var(--border-sketch)] transition-colors"
          >
            <PhoneCall size={14} className="text-[var(--accent-teal)]" />
            <span>{settings.phone}</span>
          </a>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-xs font-semibold bg-[var(--accent-purple)] text-[#FFFFFF] border-[1.5px] border-[var(--border-strong)] shadow-[2px_2px_0px_var(--border-strong)] hover:brightness-95 active:translate-y-[-1px] transition-all"
          >
            <span>Start a Project</span>
            <ArrowRight size={14} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-[8px] border border-[var(--border-sketch)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mt-2 max-w-[1280px] mx-auto lg:hidden bg-[var(--surface-card)] border-[1.5px] border-[var(--border-strong)] rounded-[8px] p-4 shadow-[6px_6px_0px_var(--border-sketch)] pointer-events-auto space-y-3 z-[200]">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  prefetch={true}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm py-2.5 px-3 rounded-[8px] transition-colors ${
                    isActive
                      ? 'font-semibold bg-[var(--surface-subtle)] text-[var(--accent-purple)] border border-[var(--border-sketch)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-dashed border-[var(--border-sketch)] flex flex-col gap-2">
            <a
              href={`tel:${cleanPhoneTel}`}
              className="flex items-center justify-center gap-2 text-xs font-mono-stats font-semibold text-[var(--ink-primary)] py-2.5 bg-[var(--surface-subtle)] border border-[var(--border-sketch)] rounded-[8px]"
            >
              <PhoneCall size={14} className="text-[var(--accent-teal)]" />
              <span>Call {settings.phone}</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-[8px] text-xs font-semibold bg-[var(--accent-purple)] text-[#FFFFFF] border-[1.5px] border-[var(--border-strong)]"
            >
              <span>Start a Project</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
