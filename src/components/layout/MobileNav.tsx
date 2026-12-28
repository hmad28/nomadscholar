import { Award, Compass, Home, Info, Users, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';
import type { TranslationKey } from '../../data/translations';

interface MobileNavItem {
  to: string;
  labelKey: TranslationKey;
  shortLabel: { id: string; en: string };
  icon: LucideIcon;
  end?: boolean;
}

const MOBILE_NAV_ITEMS: MobileNavItem[] = [
  {
    to: '/',
    labelKey: 'nav.home',
    shortLabel: { id: 'Beranda', en: 'Home' },
    icon: Home,
    end: true,
  },
  {
    to: '/explore',
    labelKey: 'nav.explore',
    shortLabel: { id: 'Explore', en: 'Explore' },
    icon: Compass,
  },
  {
    to: '/dossier',
    labelKey: 'nav.dossier',
    shortLabel: { id: 'Dossier', en: 'Dossier' },
    icon: Award,
  },
  {
    to: '/squads',
    labelKey: 'nav.squads',
    shortLabel: { id: 'Squad', en: 'Squad' },
    icon: Users,
  },
  {
    to: '/about',
    labelKey: 'nav.about',
    shortLabel: { id: 'Tentang', en: 'About' },
    icon: Info,
  },
];

export function MobileNav() {
  const { t, L } = useApp();

  return (
    <nav
      aria-label={L({ id: 'Navigasi seluler', en: 'Mobile navigation' })}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface shadow-card md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                aria-label={t(item.labelKey)}
                className={({ isActive }) =>
                  [
                    'flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors motion-reduce:transition-none',
                    isActive
                      ? 'font-semibold text-navy bg-amber-light/70 border-t-2 border-t-amber'
                      : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                  ].join(' ')
                }
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full">{L(item.shortLabel)}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
