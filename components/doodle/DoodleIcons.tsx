'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface DoodleStrokeProps {
  className?: string;
  color?: string;
}

export function DoodleUnderline({
  className = '',
  color = 'var(--accent-purple)',
}: DoodleStrokeProps) {
  return (
    <svg
      viewBox="0 0 260 22"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M4 15.5C58 8.5 135 5.2 254 11.8"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      />
      <motion.path
        d="M22 19.2C94 14.2 178 13.6 242 17.5"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.65"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, delay: 0.18, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function DoodleCircle({
  className = '',
  color = 'var(--accent-amber)',
}: DoodleStrokeProps) {
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M14 34C10 15 56 6 98 8C144 10 172 21 168 38C164 53 122 58 82 56C40 54 19 46 21 28"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function DoodleArrow({
  className = '',
  color = 'var(--ink-muted)',
}: DoodleStrokeProps) {
  return (
    <svg
      viewBox="0 0 88 46"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.path
        d="M6 34C24 16 52 14 78 22"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="4 4"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      />
      <motion.path
        d="M67 14L80 22.5L68 30"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.35, delay: 0.45, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function DoodleSpark({
  className = '',
  color = 'var(--accent-amber)',
}: DoodleStrokeProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M18 3L20.5 14.5L32 17L20.5 19.5L18 31L15.5 19.5L4 17L15.5 14.5L18 3Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleWorldSketch({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 280"
      fill="none"
      aria-label="Global collaboration sketch map"
      className={`w-full h-auto ${className}`}
    >
      {/* Loose sketched continents */}
      <motion.path
        d="M72 95C90 70 132 68 148 92C162 115 142 146 116 144C96 142 84 166 105 186C125 204 134 226 116 244C98 238 82 204 86 176C72 152 58 118 72 95Z"
        stroke="var(--ink-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="var(--surface-subtle)"
        initial={{ pathLength: 0.15 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      <motion.path
        d="M235 68C272 56 322 66 328 96C334 118 294 126 276 142C296 154 304 192 280 218C260 236 242 208 242 178C234 156 218 134 222 104C224 88 225 74 235 68Z"
        stroke="var(--ink-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="var(--surface-subtle)"
        initial={{ pathLength: 0.15 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
      />
      <motion.path
        d="M356 76C394 64 468 72 486 104C498 128 468 158 432 162C412 166 384 148 368 128C354 112 342 84 356 76Z"
        stroke="var(--ink-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="var(--surface-subtle)"
        initial={{ pathLength: 0.15 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
      />
      <motion.path
        d="M446 192C474 184 504 198 498 224C492 246 454 248 442 228C434 214 434 198 446 192Z"
        stroke="var(--ink-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="var(--surface-subtle)"
        initial={{ pathLength: 0.15 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
      />

      {/* Dashed collaboration arcs from India engineering desk */}
      <motion.path
        d="M392 134C320 56 184 44 126 102"
        stroke="var(--accent-purple)"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, delay: 0.35 }}
      />
      <motion.path
        d="M392 134C344 82 302 74 268 92"
        stroke="var(--accent-blue)"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.45 }}
      />
      <motion.path
        d="M392 134C424 156 446 182 464 210"
        stroke="var(--accent-teal)"
        strokeWidth="2.4"
        strokeDasharray="6 5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, delay: 0.55 }}
      />

      {/* Hub pins */}
      {[
        { x: 126, y: 102, color: 'var(--accent-purple)', label: 'US / Canada' },
        { x: 268, y: 92, color: 'var(--accent-blue)', label: 'UK / Europe' },
        { x: 392, y: 134, color: 'var(--accent-amber)', label: 'Ostrune HQ' },
        { x: 464, y: 210, color: 'var(--accent-teal)', label: 'AU / APAC' },
      ].map((pin) => (
        <g key={pin.label}>
          <circle cx={pin.x} cy={pin.y} r="7" fill={pin.color} stroke="var(--surface-card)" strokeWidth="2.5" />
          <text
            x={pin.x + 12}
            y={pin.y + 4}
            fill="var(--ink-primary)"
            fontSize="12"
            fontWeight="700"
            fontFamily="monospace"
          >
            {pin.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
