import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cultureScenarios } from '../../data/culture';
import { useApp } from '../../hooks/useApp';
import type { CountryCode } from '../../types';
import { Button } from '../ui';
import { ScenarioCard } from './ScenarioCard';

export interface CultureCoachProps {
  countryCode?: CountryCode;
}

export function CultureCoach({ countryCode }: CultureCoachProps) {
  const { t } = useApp();
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const matchingScenarios = countryCode
    ? cultureScenarios.filter((scenario) => scenario.countryCode === countryCode)
    : cultureScenarios;
  const scenarios =
    matchingScenarios.length > 0 ? matchingScenarios : cultureScenarios;
  const currentIndex = scenarioIndex % scenarios.length;

  const nextScenario = () => {
    setScenarioIndex((current) => (current + 1) % scenarios.length);
  };

  return (
    <section aria-label={t('home.cultureHeading')} className="space-y-4">
      <ScenarioCard
        key={scenarios[currentIndex].id}
        scenario={scenarios[currentIndex]}
      />
      <div className="flex justify-end">
        <Button
          variant="ghost"
          rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          onClick={nextScenario}
        >
          {t('culture.nextScenario')}
        </Button>
      </div>
    </section>
  );
}
