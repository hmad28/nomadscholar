import { Compass, Globe2, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { ProfileForm } from '../components/profile';
import { Badge, Card, Toast } from '../components/ui';
import { useApp } from '../hooks/useApp';

const featureRows = [
  {
    feature: { id: 'Daftar Misi', en: 'Mission list' },
    implementation: {
      id: '4 peluang dan 12 Action Track lintas 3 kategori',
      en: '4 opportunities and 12 Action Tracks across 3 categories',
    },
    route: '/explore',
  },
  {
    feature: { id: 'Detail Misi', en: 'Mission detail' },
    implementation: {
      id: 'Tujuan, checklist langkah, widget, dan klaim Visa Stamp',
      en: 'Goals, step checklist, widgets, and Visa Stamp claiming',
    },
    route: '/tracks/:id',
  },
  {
    feature: { id: 'Paspor Digital', en: 'Digital passport' },
    implementation: {
      id: 'Visa Stamp, XP, progres kategori, dan readiness',
      en: 'Visa Stamps, XP, category progress, and readiness',
    },
    route: '/dossier',
  },
  {
    feature: { id: 'Dua Bahasa', en: 'Two languages' },
    implementation: {
      id: 'Ganti bahasa real-time dan fitur budaya',
      en: 'Real-time language switching and culture practice',
    },
    route: '/ & /tracks/:id',
  },
  {
    feature: { id: 'Papan Tim', en: 'Team board' },
    implementation: {
      id: 'Gabung squad lintas sekolah dan papan peringkat',
      en: 'Cross-school squad joining and leaderboard',
    },
    route: '/squads',
  },
] as const;

export function AboutPage() {
  const { t, L } = useApp();
  const [saved, setSaved] = useState(false);

  const problems = [
    {
      icon: Compass,
      title: L({ id: 'Bingung mulai dari mana', en: 'Unsure where to start' }),
      text: L({
        id: 'Informasi peluang terserak, sehingga pelajar sulit menentukan langkah pertama.',
        en: 'Opportunity information is scattered, making the first step unclear.',
      }),
    },
    {
      icon: Globe2,
      title: L({ id: 'Bahasa dan budaya terasa asing', en: 'Language and culture feel unfamiliar' }),
      text: L({
        id: 'Anggota lintas sekolah perlu konteks sosial dan frasa yang relevan.',
        en: 'Cross-school members need useful social context and relevant phrases.',
      }),
    },
    {
      icon: Users,
      title: L({ id: 'Kontribusi belum terlihat', en: 'Small contributions are not visible' }),
      text: L({
        id: 'Pengerjaan kecil perlu tercatat agar progres dan motivasi terasa nyata.',
        en: 'Small efforts need a record so progress and motivation become visible.',
      }),
    },
  ];

  return (
    <div className="space-y-8">
      {saved ? (
        <Toast
          message={t('toast.profileSaved')}
          tone="success"
          onDismiss={() => setSaved(false)}
          autoHideMs={5000}
        />
      ) : null}

      <Card as="section" accent="navy" padding="lg">
        <Badge tone="navy" icon={<Compass className="h-3.5 w-3.5" />}>
          YEN
        </Badge>
        <h1 className="mt-4 font-heading text-3xl font-bold text-ink sm:text-4xl">
          {t('about.heading')}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {L({
            id: 'Young Explorers Network adalah studi kasus untuk membantu pelajar menemukan peluang global, berlatih kesiapan lintas budaya, dan melihat progres bersama.',
            en: 'Young Explorers Network is the project context for helping students find global opportunities, practice cross-cultural readiness, and make progress visible together.',
          })}
        </p>
      </Card>

      <section aria-labelledby="about-problems-heading">
        <h2 id="about-problems-heading" className="font-heading text-2xl font-bold text-ink">
          {L({ id: 'Tiga masalah yang kami jawab', en: 'Three challenges we address' })}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {problems.map((problem) => (
            <Card key={problem.title}>
              <problem.icon className="h-6 w-6 text-navy" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-lg font-bold text-ink">{problem.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{problem.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="feature-map-heading">
        <h2 id="feature-map-heading" className="font-heading text-2xl font-bold text-ink">
          {L({ id: 'Pemetaan fitur brief', en: 'Brief feature map' })}
        </h2>
        <div className="mt-4 overflow-x-auto rounded-card border border-line bg-surface">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-surface-muted">
              <tr>
                <th className="px-4 py-3 font-semibold text-ink">
                  {L({ id: 'Fitur wajib brief', en: 'Required brief feature' })}
                </th>
                <th className="px-4 py-3 font-semibold text-ink">
                  {L({ id: 'Implementasi', en: 'Implementation' })}
                </th>
                <th className="px-4 py-3 font-semibold text-ink">
                  {L({ id: 'Halaman', en: 'Page' })}
                </th>
              </tr>
            </thead>
            <tbody>
              {featureRows.map((row) => (
                <tr key={row.route} className="border-t border-line">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    {L(row.feature)}
                  </th>
                  <td className="px-4 py-3 text-ink-muted">{L(row.implementation)}</td>
                  <td className="px-4 py-3 font-mono text-xs text-navy">{row.route}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3" aria-label={L({ id: 'Tiga sub-tema', en: 'Three subthemes' })}>
        {[
          {
            title: L({ id: 'Technology', en: 'Technology' }),
            text: L({
              id: 'Website ringan dan responsif, peta peluang interaktif, serta kalkulator biaya hidup.',
              en: 'A lightweight responsive website, interactive opportunity map, and cost calculator.',
            }),
            accent: 'technology' as const,
          },
          {
            title: L({ id: 'Language', en: 'Language' }),
            text: L({
              id: 'Sistem dwibahasa ID/EN dan Culture Coach untuk skenario budaya serta frasa lokal.',
              en: 'A bilingual ID/EN system and Culture Coach for social scenarios and local phrases.',
            }),
            accent: 'language' as const,
          },
          {
            title: L({ id: 'Leadership', en: 'Leadership' }),
            text: L({
              id: 'Study Squad lintas sekolah, Action Track kepemimpinan, dan kontribusi yang tercatat.',
              en: 'Cross-school Study Squads, leadership action tracks, and visible recorded contributions.',
            }),
            accent: 'leadership' as const,
          },
        ].map((theme) => (
          <Card key={theme.title} accent={theme.accent}>
            <h2 className="font-heading text-lg font-bold text-ink">{theme.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{theme.text}</p>
          </Card>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)]">
        <Card as="section" accent="language" padding="lg">
          <ShieldCheck className="h-6 w-6 text-teal-ink" aria-hidden="true" />
          <h2 className="mt-3 font-heading text-xl font-bold text-ink">{t('about.privacy')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {L({
              id: 'Profil dan progres disimpan hanya pada localStorage perangkat yang digunakan. Tidak ada akun server atau pengumpulan data otomatis yang digunakan pada MVP ini.',
              en: 'The profile and progress are stored only in localStorage on the device in use. This MVP does not use server accounts or automatic data collection.',
            })}
          </p>
        </Card>
        <ProfileForm onSaved={() => setSaved(true)} />
      </div>

      <Card as="section" accent="navy" padding="lg">
        <h2 className="font-heading text-xl font-bold text-ink">{t('about.team')}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            {
              name: 'Malik Ibrahim',
              role: L({ id: 'Fondasi & pengalaman aplikasi', en: 'Foundation & app experience' }),
            },
            {
              name: 'Shilah',
              role: L({ id: 'Konten, bahasa, dan cerita', en: 'Content, language, and narrative' }),
            },
            {
              name: 'Alghifary',
              role: L({ id: 'State, gamifikasi, dan pengujian', en: 'State, gamification, and testing' }),
            },
          ].map((member) => (
            <div key={member.name} className="rounded-card border border-line p-4">
              <p className="font-semibold text-ink">{member.name}</p>
              <p className="mt-1 text-sm text-ink-muted">{member.role}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
