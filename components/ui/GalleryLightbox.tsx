'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryLightboxProps {
  images: string[];
  projectTitle?: string;
}

export default function GalleryLightbox({ images, projectTitle }: GalleryLightboxProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const realScreenshots = (images || []).filter(
    (url) => Boolean(url) && !url.includes('images.unsplash.com')
  );

  if (realScreenshots.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-[var(--ink-primary)]">Project Screenshots</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {realScreenshots.map((url, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImage(url)}
            className="relative h-72 rounded-[8px] overflow-hidden border-[1.5px] border-[var(--border-sketch)] hover:border-[var(--border-strong)] cursor-pointer group transition-colors bg-[var(--surface-subtle)]"
          >
            <Image
              src={url}
              alt={`${projectTitle || 'Project'} Screenshot ${idx + 1}`}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-[#2A2A2A]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[#FFFFFF] gap-2 font-mono-stats text-xs uppercase tracking-wider">
              <ZoomIn size={17} />
              <span>View Full Screen</span>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[300] bg-[#2A2A2A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 p-2 rounded-[8px] bg-[var(--surface-card)] border border-[var(--border-strong)] text-[var(--ink-primary)] cursor-pointer"
            >
              <X size={20} />
            </button>
            <div
              className="relative max-w-4xl w-full aspect-[16/10] rounded-[8px] overflow-hidden border-2 border-[var(--surface-card)]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt={projectTitle || 'Screenshot preview'}
                fill
                className="object-contain bg-[var(--surface-paper)]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
