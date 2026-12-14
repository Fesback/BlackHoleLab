import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { en } from './en';
import { es } from './es';
import { Locale, TranslationDictionary } from './types';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDictionary;
}

const DICTIONARIES: Record<Locale, TranslationDictionary> = {
  en,
  es,
};

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Always load English by default when a visitor opens the site
  const [locale, setLocale] = useState<Locale>('en');

  const value = useMemo<I18nContextValue>(() => {
    return {
      locale,
      setLocale,
      t: DICTIONARIES[locale],
    };
  }, [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = DICTIONARIES[locale].meta.title;
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
