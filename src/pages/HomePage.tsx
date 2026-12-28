import {
  Compass,
  FileCheck2,
  Globe2,
  MapPin,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CultureCoach, DailyPhrase } from '../components/culture';
import { OpportunityMap } from '../components/explore';
import { Badge, Card } from '../components/ui';
import { useApp } from '../hooks/useApp';

export function HomePage() {
  const { t, totalXp, rank, L } = useApp();

  const problems = [
    {
      icon: MapPin,
      accent: 'technology' as const,
      titleKey: 'home.problemExploreTitle' as const,
      descriptionKey: 'home.problemExploreDescription' as const,
    },
    {
      icon: Compass,
      accent: 'language' as const,
      titleKey: 'home.problemCultureTitle' as const,
      descriptionKey: 'home.problemCultureDescription' as const,
    },
    {
      icon: Users,
      accent: 'leadership' as const,
      titleKey: 'home.problemSquadTitle' as const,
      descriptionKey: 'home.problemSquadDescription' as const,
    },
  ];

  const steps = [
    'home.stepExplore',
    'home.stepChoose',
    'home.stepPrepare',
    'home.stepClaim',
    'home.stepSquad',
  ] as const;

  return (
    <div className="space-y-8">
      <Card as="section" accent="navy" padding="lg">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="navy" icon={<Compass className="h-3.5 w-3.5" />}>
            {t('app.name')}
          </Badge>
          <Badge tone="amber" mono>
            {totalXp} {t('common.xp')}
          </Badge>
          <Badge tone="neutral">{L(rank.name)}</Badge>
        </div>

        <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
          {t('home.heading')}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          {t('home.description')}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/explore"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light motion-reduce:transition-none"
          >
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            {t('home.exploreCta')}
          </Link>
          <Link
            to="/dossier"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-surface-muted motion-reduce:transition-none"
          >
            <FileCheck2 className="h-4 w-4" aria-hidden="true" />
            {t('home.dossierCta')}
          </Link>
        </div>
      </Card>

      <OpportunityMap />

      <section aria-labelledby="problem-heading">
        <h2 id="problem-heading" className="font-heading text-2xl font-bold text-ink">
          {t('home.problemHeading')}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
              <Card key={problem.titleKey} accent={problem.accent}>
                <Icon className="h-6 w-6 text-navy" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-ink">
                  {t(problem.titleKey)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {t(problem.descriptionKey)}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="culture-heading" className="space-y-4">
        <h2 id="culture-heading" className="font-heading text-2xl font-bold text-ink">
          {t('home.cultureHeading')}
        </h2>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(260px,0.55fr)]">
          <CultureCoach />
          <DailyPhrase />
        </div>
      </section>

      <Card as="section" accent="navy" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="font-heading text-2xl font-bold text-ink">
          {t('home.stepsHeading')}
        </h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((stepKey, index) => (
            <li
              key={stepKey}
              className="flex min-h-24 items-start gap-3 rounded-card border border-line p-4"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy font-mono text-sm font-bold text-white">
                {index + 1}
              </span>
              <span className="pt-1 text-sm font-semibold leading-relaxed text-ink">
                {t(stepKey)}
              </span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
