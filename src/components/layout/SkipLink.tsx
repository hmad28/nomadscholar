import { useApp } from '../../hooks/useApp';

export function SkipLink() {
  const { L } = useApp();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-control focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-elevated"
    >
      {L({ id: 'Lewati ke konten', en: 'Skip to content' })}
    </a>
  );
}
