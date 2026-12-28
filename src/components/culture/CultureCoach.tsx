import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cultureScenarios } from '../../data/culture';
import { useApp } from '../../hooks/useApp';
import { Button } from '../ui';
import { ScenarioCard } from './ScenarioCard';

export function CultureCoach() {
  const { t } = useApp();
  const [scenarioIndex, setScenarioIndex] = useState(0);

  const nextScenario = () => {
    setScenarioIndex((current) => (current + 1) % cultureScenarios.length);
  };

  return (
    <section aria-label={t('home.cultureHeading')} className="space-y-4">
      <ScenarioCard key={cultureScenarios[scenarioIndex].id} scenario={cultureScenarios[scenarioIndex]} />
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
