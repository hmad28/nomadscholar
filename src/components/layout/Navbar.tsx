import { Compass, Sparkles } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';
import type { TranslationKey } from '../../data/translations';
import type { Language } from '../../types';
import { LanguageToggle } from './LanguageToggle';

export interface NavbarProps {
  onLanguageChange?: (language: Language) => void;
}

const NAV_ITEMS: { to: string; labelKey: TranslationKey; end?: boolean }[] = [
  { to: '/', labelKey: 'nav.home', end: true },
  { to: '/explore', labelKey: 'nav.explore' },
  { to: '/dossier', labelKey: 'nav.dossier' },
  { to: '/squads', labelKey: 'nav.squads' },
  { to: '/about', labelKey: 'nav.about' },
];

export function Navbar({ onLanguageChange }: NavbarProps) {
  const { totalXp, t, L } = useApp();

  return (
    <header className="sticky top-0 z-30 border-b border-navy-light bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-3 py-2.5 sm:gap-2 sm:px-4 lg:gap-3 lg:px-6">
        <Link
          to="/"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control px-1 font-heading text-base font-bold tracking-tight text-white lg:gap-2.5 lg:text-lg"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-bright text-navy-dark">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            Nomad<span className="text-amber-bright">Scholar</span>
          </span>
        </Link>

        <nav
          aria-label={L({ id: 'Navigasi utama', en: 'Primary navigation' })}
          className="hidden lg:flex lg:items-center lg:gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'inline-flex min-h-11 items-center whitespace-nowrap rounded-control px-2 py-2 text-xs font-medium transition-colors motion-reduce:transition-none lg:px-3 lg:text-sm',
                  isActive
                    ? 'bg-amber-bright font-semibold text-navy-dark'
                    : 'text-slate-200 hover:bg-navy-light hover:text-white',
                ].join(' ')
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
          <Link
            to="/dossier"
            aria-label={L({
              id: `Total poin ${totalXp} XP, buka dossier`,
              en: `Total ${totalXp} XP, open dossier`,
            })}
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-pill border border-navy-light bg-navy-light/80 px-2.5 py-1.5 font-mono text-xs font-semibold text-amber-bright transition-colors hover:bg-navy-light motion-reduce:transition-none lg:px-3"
          >
            <Sparkles className="hidden h-3.5 w-3.5 shrink-0 lg:inline" aria-hidden="true" />
            <span>
              {totalXp} {t('common.xp')}
            </span>
          </Link>

          <LanguageToggle onChange={onLanguageChange} />
        </div>
      </div>
    </header>
  );
}
