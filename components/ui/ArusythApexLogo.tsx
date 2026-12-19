import React from 'react';

interface OstruneLogoProps {
  className?: string;
  size?: number;
}

export default function ArusythApexLogo({ className = '', size = 32 }: OstruneLogoProps) {
  return (
    <div
      className={`relative rounded-[8px] overflow-hidden bg-[var(--surface-card)] border-[1.5px] border-[var(--border-strong)] flex items-center justify-center shrink-0 shadow-[2px_2px_0px_var(--accent-amber)] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: size * 0.72, height: size * 0.72 }}
      >
        {/* Preserved Ostrune "O" with orbit arc */}
        <circle
          cx="12"
          cy="12"
          r="7.2"
          stroke="var(--ink-primary)"
          strokeWidth="2.8"
          fill="none"
        />
        <path
          d="M4.5 18.8 Q10.5 9.2 19.5 5.2"
          stroke="var(--accent-amber)"
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
