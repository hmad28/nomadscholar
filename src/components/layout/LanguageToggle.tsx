import { Globe } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { Language } from '../../types';

export interface LanguageToggleProps {
  onChange?: (language: Language) => void;
}

export function LanguageToggle({ onChange }: LanguageToggleProps) {
  const { state, setLanguage, t } = useApp();

  function handleSelect(next: Language) {
    if (next === state.language) return;
    setLanguage(next);
    onChange?.(next);
  }

  return (
    <div
      role="group"
      aria-label={t('language.toggle')}
      className="inline-flex items-center rounded-control border border-navy-light bg-navy-dark/70 p-0.5"
    >
      <span className="hidden pl-2 pr-1 text-slate-300 sm:inline-flex" aria-hidden="true">
        <Globe className="h-3.5 w-3.5" />
      </span>
      <button
        type="button"
        onClick={() => handleSelect('id')}
        aria-label={t('language.indonesian')}
        aria-pressed={state.language === 'id'}
        className={[
          'inline-flex min-h-11 min-w-11 items-center justify-center rounded-[0.55rem] px-2.5 font-mono text-xs font-semibold transition-colors motion-reduce:transition-none',
          state.language === 'id'
            ? 'bg-amber-bright text-navy-dark'
            : 'text-slate-200 hover:bg-navy-light hover:text-white',
        ].join(' ')}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-label={t('language.english')}
        aria-pressed={state.language === 'en'}
        className={[
          'inline-flex min-h-11 min-w-11 items-center justify-center rounded-[0.55rem] px-2.5 font-mono text-xs font-semibold transition-colors motion-reduce:transition-none',
          state.language === 'en'
            ? 'bg-amber-bright text-navy-dark'
            : 'text-slate-200 hover:bg-navy-light hover:text-white',
        ].join(' ')}
      >
        EN
      </button>
    </div>
  );
}
