import { UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';
import { Button, Card } from '../ui';

export interface ProfilePromptProps {
  onEdit?: () => void;
}

export function ProfilePrompt({ onEdit }: ProfilePromptProps) {
  const { state, L } = useApp();
  if (state.profile !== null) return null;

  return (
    <Card
      as="section"
      accent="leadership"
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-white">
          <UserRound className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="font-heading text-base font-bold text-ink">
            {L({ id: 'Lengkapi profil penjelajahmu', en: 'Complete your explorer profile' })}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            {L({
              id: 'Tambahkan nama, sekolah, bahasa, dan minat agar rekomendasi belajarmu lebih sesuai.',
              en: 'Add your name, school, language, and interests for more relevant recommendations.',
            })}
          </p>
        </div>
      </div>
      {onEdit ? (
        <Button type="button" variant="secondary" onClick={onEdit}>
          {L({ id: 'Isi profil', en: 'Fill in profile' })}
        </Button>
      ) : (
        <Link
          to="/about"
          className="inline-flex min-h-11 items-center justify-center rounded-control border border-transparent bg-sky px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-dark"
        >
          {L({ id: 'Isi profil', en: 'Fill in profile' })}
        </Link>
      )}
    </Card>
  );
}
