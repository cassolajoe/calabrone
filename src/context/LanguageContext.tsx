import { useEffect, useState, type ReactNode } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { LanguageContext, type Locale } from '../hooks/useLanguage';

const STORAGE_KEY = 'calabrone-locale';

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'pt';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'pt' || stored === 'it') return stored;
  return 'pt';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'it';
    document.title =
      locale === 'pt'
        ? 'Torrefazione Calabrone — O caráter do café italiano'
        : 'Torrefazione Calabrone — Il carattere del caffè italiano';
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
  };

  const toggleLocale = () => {
    setLocaleState((prev) => (prev === 'pt' ? 'it' : 'pt'));
  };

  return (
    <LanguageContext.Provider
      value={{ locale, t: TRANSLATIONS[locale], setLocale, toggleLocale }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
