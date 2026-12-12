import { useLanguage, type Locale } from '../hooks/useLanguage';

interface LanguageToggleProps {
  className?: string;
}

const OPTIONS: { code: Locale; label: string; title: string }[] = [
  { code: 'pt', label: 'PT', title: 'Português' },
  { code: 'it', label: 'IT', title: 'Italiano' },
];

export function LanguageToggle({ className = '' }: LanguageToggleProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.a11y.languageSwitcherAria}
      className={`inline-flex items-center border border-[#596447]/65 bg-[#20231F]/80 ${className}`}
    >
      {OPTIONS.map((option) => {
        const isActive = locale === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-pressed={isActive}
            title={option.title}
            className={`cursor-pointer px-2.5 py-2 text-[10px] font-semibold tracking-[0.22em] uppercase transition-colors duration-300 ${
              isActive
                ? 'bg-[#596447] text-[#F2F0E8]'
                : 'bg-transparent text-[#D8D2BE]/75 hover:bg-[#394331]/65 hover:text-[#F2F0E8]'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
