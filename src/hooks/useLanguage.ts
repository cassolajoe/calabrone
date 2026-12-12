import { createContext, useContext } from 'react';
import type { SiteDictionary } from '../data/translations';

export type Locale = 'pt' | 'it';

export interface LanguageContextValue {
  locale: Locale;
  t: SiteDictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
