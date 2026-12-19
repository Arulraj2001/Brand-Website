'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'GBP' | 'AUD' | 'CAD';

export interface CurrencyConfig {
  code: CurrencyCode;
  name: string;
  symbol: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', name: 'US Dollar', symbol: '$' },
  INR: { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  EUR: { code: 'EUR', name: 'Euro', symbol: '€' },
  GBP: { code: 'GBP', name: 'British Pound', symbol: '£' },
  AUD: { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  CAD: { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
};

const DEFAULT_RATES: Record<CurrencyCode, number> = {
  USD: 1.0,
  INR: 83.5,
  EUR: 0.92,
  GBP: 0.79,
  AUD: 1.52,
  CAD: 1.36,
};

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  rates: Record<CurrencyCode, number>;
  formatBudgetLabel: (usdRange: string) => string;
  convertAmount: (usdAmount: number) => { amount: number; formatted: string };
  isConverted: boolean;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'USD',
  setCurrency: () => {},
  rates: DEFAULT_RATES,
  formatBudgetLabel: (range) => range,
  convertAmount: (amt) => ({ amount: amt, formatted: `$${amt.toLocaleString()}` }),
  isConverted: false,
});

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [rates, setRates] = useState<Record<CurrencyCode, number>>(DEFAULT_RATES);

  useEffect(() => {
    async function fetchRates() {
      try {
        const res = await fetch('/api/exchange-rates');
        if (res.ok) {
          const data = await res.json();
          if (data.rates) {
            setRates((prev) => ({ ...prev, ...data.rates }));
          }
        }
      } catch {
        // Use fallback rates cleanly
      }
    }
    fetchRates();
  }, []);

  const rate = rates[currency] || 1.0;
  const config = CURRENCIES[currency] || CURRENCIES.USD;
  const isConverted = currency !== 'USD';

  const convertAmount = (usdAmount: number) => {
    const converted = Math.round(usdAmount * rate);
    const formatted = `${config.symbol}${converted.toLocaleString()}`;
    return { amount: converted, formatted };
  };

  const formatBudgetLabel = (usdRange: string) => {
    if (!isConverted) return usdRange;

    const clean = usdRange.replace(/,/g, '');
    const plusMatch = clean.match(/\$(\d+)\+/);
    if (plusMatch) {
      const val = parseInt(plusMatch[1], 10);
      return `${convertAmount(val).formatted}+`;
    }

    const rangeMatch = clean.match(/\$(\d+)[–-]\$?(\d+)/);
    if (rangeMatch) {
      const min = parseInt(rangeMatch[1], 10);
      const max = parseInt(rangeMatch[2], 10);
      return `${convertAmount(min).formatted}–${convertAmount(max).formatted}`;
    }

    const singleMatch = clean.match(/\$(\d+)/);
    if (singleMatch) {
      const val = parseInt(singleMatch[1], 10);
      return convertAmount(val).formatted;
    }

    return usdRange;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        rates,
        formatBudgetLabel,
        convertAmount,
        isConverted,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
