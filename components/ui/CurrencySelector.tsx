'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useCurrency, CURRENCIES, CurrencyCode } from './CurrencyContext';

interface CurrencySelectorProps {
  className?: string;
  variant?: 'pill' | 'dropdown';
}

export default function CurrencySelector({ className = '' }: CurrencySelectorProps) {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeConfig = CURRENCIES[currency] || CURRENCIES.USD;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] bg-[var(--surface-card)] border border-[var(--border-sketch)] rounded-[8px] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
        aria-label="Select display currency"
      >
        <Globe size={13} className="text-[var(--accent-blue)] shrink-0" />
        <span className="font-mono-stats">{activeConfig.code} ({activeConfig.symbol})</span>
        <ChevronDown size={12} className={`text-[var(--ink-muted)] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-1.5 w-48 rounded-[8px] bg-[var(--surface-card)] border-[1.5px] border-[var(--border-strong)] shadow-[4px_4px_0px_var(--border-sketch)] z-[310] py-1 text-xs font-medium">
          <div className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-mono-stats font-semibold text-[var(--ink-muted)] border-b border-dashed border-[var(--border-sketch)]">
            Display Currency
          </div>
          {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
            const item = CURRENCIES[code];
            const isSelected = currency === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setCurrency(code);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 flex items-center justify-between transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--surface-subtle)] text-[var(--accent-purple)] font-bold'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                <span className="font-mono-stats">{item.code} ({item.symbol})</span>
                <span className="text-[11px] text-[var(--ink-muted)]">{item.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
