'use client';

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function ScrollInkBar() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    restDelta: 0.001,
  });

  if (pathname?.startsWith('/admin')) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[200] pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-blue), var(--accent-teal))',
      }}
    />
  );
}
