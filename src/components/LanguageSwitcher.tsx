import { useStore } from '../store/StoreContext';
import type { Language } from '../types';

interface LanguageSwitcherProps {
  compact?: boolean;
  onDarkBar?: boolean;
}

const OPTIONS: Array<{ id: Language; label: string; shortLabel: string }> = [
  { id: 'en', label: 'EN', shortLabel: 'EN' },
  { id: 'ro', label: 'Roman', shortLabel: 'RO' },
  { id: 'ur', label: 'اردو', shortLabel: 'اردو' },
];

export function LanguageSwitcher({ compact = false, onDarkBar = false }: LanguageSwitcherProps) {
  const { lang, setLanguage } = useStore();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center p-0.5 rounded-full border shrink-0 ${
        onDarkBar
          ? 'bg-white/15 dark:bg-dark-surface/40 border-white/25 dark:border-dark-outline-variant'
          : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
      }`}
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLanguage(opt.id)}
            aria-pressed={active}
            className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] font-label leading-none transition-colors ${
              opt.id === 'ur' ? 'font-urdu text-[12px] py-0.5' : ''
            } ${
              active
                ? onDarkBar
                  ? 'bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-bold shadow-xs'
                  : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-bold'
                : onDarkBar
                ? 'text-white/90 hover:text-white'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
}
