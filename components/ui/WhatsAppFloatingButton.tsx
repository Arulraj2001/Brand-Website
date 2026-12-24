'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import WhatsAppIcon from './WhatsAppIcon';
import { useSiteSettings } from '@/lib/useSiteData';

export default function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const { settings } = useSiteSettings();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const phoneNumber = settings.whatsapp_number.replace(/[^0-9]/g, '');
  if (!phoneNumber) {
    return null;
  }
  const message = encodeURIComponent(
    `Hi ${settings.brand_name || 'Ostrune'}! I would like to discuss a project.`
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className="fixed bottom-6 right-6 z-[200] w-12 h-12 rounded-[8px] bg-[var(--accent-teal)] text-[#FFFFFF] border-[1.5px] border-[var(--border-strong)] shadow-[3px_3px_0px_var(--border-strong)] flex items-center justify-center hover:brightness-95 transition-all"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon size={22} fill="white" />
    </motion.a>
  );
}
