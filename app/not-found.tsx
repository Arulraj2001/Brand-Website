import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import Button from '@/components/ui/Button';
import { DoodleArrow } from '@/components/doodle/DoodleIcons';

export default function NotFound() {
  return (
    <div className="min-h-[75dvh] flex items-center justify-center px-6 py-20">
      <div className="sketch-offset-box max-w-lg w-full p-8 sm:p-10 text-center space-y-5">
        <div className="inline-flex items-center gap-2 sketch-tape text-[var(--accent-red)]">
          <Compass size={13} />
          <span>404 — Page Missing</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[var(--ink-primary)]">
          We couldn&apos;t find that sketch
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
          The page may have moved or the URL contains a typo. Jump back to the studio homepage or browse our shipped case studies.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button variant="primary" size="md" href="/">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Button>
          <Button variant="secondary" size="md" href="/portfolio">
            <span>View Case Studies</span>
          </Button>
        </div>

        <div className="flex justify-center pt-2">
          <DoodleArrow className="w-12 h-6" />
        </div>
      </div>
    </div>
  );
}
