'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, User, Globe, Clock, ShieldCheck, Code2, Cpu, Rocket } from 'lucide-react';
import { useTeamMembers } from '@/lib/useSiteData';
import { DoodleWorldSketch, DoodleUnderline } from '@/components/doodle/DoodleIcons';
import Button from '@/components/ui/Button';

export default function AboutClient() {
  const { teamMembers } = useTeamMembers();

  return (
    <div style={{ paddingBlock: 'clamp(2.5rem, 5vw, 4.5rem)' }} className="space-y-12">
      {/* 1. Asymmetric Intro Header */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <span className="sketch-tape text-[var(--accent-purple)]">
              Studio Philosophy
            </span>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight text-[var(--ink-primary)] leading-[1.12]">
              Built by engineers who{' '}
              <span className="relative inline-block text-[var(--accent-purple)]">
                sketch first
                <DoodleUnderline color="var(--accent-purple)" className="absolute left-0 -bottom-2 w-full h-3" />
              </span>{' '}
              and ship fast.
            </h1>
            <p className="text-base sm:text-lg text-[var(--ink-secondary)] prose-measure">
              Ostrune started with a practical observation: slow websites and overcomplicated agency retainers hold back growing businesses. We keep teams small, senior, and directly connected to the founders we build for.
            </p>
          </div>

          <div className="lg:col-span-4 sketch-card p-5 space-y-2">
            <div className="font-mono-stats text-xs uppercase text-[var(--ink-muted)]">
              Operating Rule
            </div>
            <p className="text-sm font-medium text-[var(--ink-primary)]">
              Direct Git commits, clear written scopes in 12 hours, and full code ownership for every client.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Global Sketch Collaboration Map (Replaces heavy 3D Globe) */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="sketch-offset-box p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="sketch-tape text-[var(--accent-blue)]">
                <Globe size={13} />
                <span>Global Collaboration</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
                Shipping software across time zones without communication fog
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
                From custom business websites and customer portals to Shopify, WordPress, and mobile apps, our workflow matches US, UK, European, APAC, and Indian working windows cleanly.
              </p>

              <div className="space-y-3 pt-1">
                <div className="p-4 rounded-[8px] border border-dashed border-[var(--border-sketch)] bg-[var(--surface-subtle)] space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono-stats font-bold">
                    <span className="text-[var(--ink-primary)]">Time Zone Overlap</span>
                    <span className="text-[var(--accent-teal)]">Worldwide</span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Scheduled review windows paired with daily async preview links.
                  </p>
                </div>
                <div className="p-4 rounded-[8px] border border-dashed border-[var(--border-sketch)] bg-[var(--surface-subtle)] space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono-stats font-bold">
                    <span className="text-[var(--ink-primary)]">Direct Engineering Desk</span>
                    <span className="text-[var(--accent-purple)]">Zero Layers</span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    Speak directly with the developer committing your features and fixes.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[8px] border border-[var(--border-sketch)] bg-[var(--surface-paper)] p-4 sm:p-6">
              <DoodleWorldSketch />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Pillars (No 3-Equal-Columns) */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="space-y-2 max-w-xl">
          <span className="sketch-tape text-[var(--accent-teal)]">Standards</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
            How every sprint stays predictable
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 sketch-card p-6 sm:p-7 space-y-3">
            <Code2 size={22} className="text-[var(--accent-purple)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Clean Code &amp; Sub-Second Speed</h3>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] prose-measure">
              We profile mobile speed, streamline bloated layouts, and structure clean backends so websites load fast and stay reliable as traffic grows.
            </p>
          </div>
          <div className="md:col-span-5 sketch-card p-6 sm:p-7 space-y-3">
            <Clock size={22} className="text-[var(--accent-amber)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Short Milestone Cycles</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Fast 5–14 day sprints with live staging deployments so progress stays measurable every week.
            </p>
          </div>
          <div className="md:col-span-5 sketch-card p-6 sm:p-7 space-y-3">
            <ShieldCheck size={22} className="text-[var(--accent-teal)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Full Ownership</h3>
            <p className="text-sm text-[var(--ink-secondary)]">
              Every Git commit, domain record, and Supabase project stays cleanly under your organization.
            </p>
          </div>
          <div className="md:col-span-7 sketch-card p-6 sm:p-7 space-y-3">
            <Cpu size={22} className="text-[var(--accent-blue)]" />
            <h3 className="text-xl font-bold text-[var(--ink-primary)]">Built for Google &amp; AI Search (AEO/GEO)</h3>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] prose-measure">
              On-Page and Off-Page SEO, Technical Core Web Vitals, Answer Engine schema, and conversion tracking ship together rather than as afterthoughts.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Team Members from Supabase */}
      <section className="max-w-[1280px] mx-auto px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="sketch-tape text-[var(--accent-amber)]">People</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--ink-primary)]">
              The Engineers Behind Ostrune
            </h2>
          </div>
          <Button variant="primary" size="md" href="/contact">
            <span>Work With Us</span>
            <ArrowRight size={15} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="sketch-card p-6 flex flex-col sm:flex-row gap-5 items-start"
            >
              <div className="w-20 h-20 rounded-[8px] overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-subtle)] shrink-0 flex items-center justify-center">
                {member.profile_image_url ? (
                  <Image
                    src={member.profile_image_url}
                    alt={member.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={28} className="text-[var(--ink-muted)]" />
                )}
              </div>

              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[var(--ink-primary)]">{member.name}</h3>
                  {member.badge && (
                    <span className="font-mono-stats text-[11px] font-semibold px-2 py-0.5 rounded-[6px] bg-[var(--surface-subtle)] border border-[var(--border-sketch)] text-[var(--accent-purple)]">
                      {member.badge}
                    </span>
                  )}
                </div>
                <div className="text-sm font-medium text-[var(--accent-blue)]">{member.role}</div>
                {member.location && (
                  <div className="text-xs font-mono-stats text-[var(--ink-muted)]">{member.location}</div>
                )}
                {member.bio && (
                  <p className="text-sm text-[var(--ink-secondary)] pt-1">{member.bio}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Note */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="sketch-offset-box p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono-stats font-bold text-[var(--accent-teal)] uppercase">
              <Rocket size={14} />
              <span>Ready to collaborate?</span>
            </div>
            <h3 className="text-2xl font-bold text-[var(--ink-primary)]">
              Send your brief for a written scope &amp; timeline
            </h3>
          </div>
          <Button variant="primary" size="lg" href="/contact">
            <span>Start a Conversation</span>
            <ArrowRight size={16} />
          </Button>
        </div>
      </section>
    </div>
  );
}
