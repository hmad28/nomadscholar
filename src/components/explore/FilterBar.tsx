import { RotateCcw, Search, X } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import type { Category, Difficulty, OpportunityType } from '../../types';
import { Button, Card } from '../ui';

export interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: Category | 'all';
  onCategoryChange: (value: Category | 'all') => void;
  difficulty: Difficulty | 'all';
  onDifficultyChange: (value: Difficulty | 'all') => void;
  opportunityType: OpportunityType | 'all';
  onOpportunityTypeChange: (value: OpportunityType | 'all') => void;
  hasActiveFilters: boolean;
  onReset: () => void;
}

const CATEGORIES: { value: Category; labelKey: 'category.technology' | 'category.language' | 'category.leadership' }[] = [
  { value: 'technology', labelKey: 'category.technology' },
  { value: 'language', labelKey: 'category.language' },
  { value: 'leadership', labelKey: 'category.leadership' },
];

const DIFFICULTIES: { value: Difficulty; labelKey: 'difficulty.easy' | 'difficulty.medium' | 'difficulty.hard' }[] = [
  { value: 'easy', labelKey: 'difficulty.easy' },
  { value: 'medium', labelKey: 'difficulty.medium' },
  { value: 'hard', labelKey: 'difficulty.hard' },
];

const OPPORTUNITY_TYPES: { value: OpportunityType; labelKey: 'opportunityType.scholarship' | 'opportunityType.exchange' | 'opportunityType.competition' }[] = [
  { value: 'scholarship', labelKey: 'opportunityType.scholarship' },
  { value: 'exchange', labelKey: 'opportunityType.exchange' },
  { value: 'competition', labelKey: 'opportunityType.competition' },
];

export function FilterBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  difficulty,
  onDifficultyChange,
  opportunityType,
  onOpportunityTypeChange,
  hasActiveFilters,
  onReset,
}: FilterBarProps) {
  const { t } = useApp();

  return (
    <Card as="section" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <label
            htmlFor="explore-search-input"
            className="block text-sm font-semibold text-ink"
          >
            {t('explore.searchLabel')}
          </label>
          <div className="relative mt-1.5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="explore-search-input"
              type="search"
              value={search}
              maxLength={80}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={t('explore.searchPlaceholder')}
              className="min-h-11 w-full rounded-control border border-line bg-paper pl-10 pr-11 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-sky focus:bg-surface focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t('common.close')}
                className="absolute right-1 top-1/2 inline-flex min-h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-control text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {hasActiveFilters ? (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="h-4 w-4" />}
            onClick={onReset}
          >
            {t('explore.resetFilters')}
          </Button>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {t('explore.categoryFilter')}
          </p>
          <div
            role="group"
            aria-label={t('explore.categoryFilter')}
            className="flex flex-wrap gap-1.5"
          >
            <Button
              size="sm"
              variant={category === 'all' ? 'primary' : 'ghost'}
              aria-pressed={category === 'all'}
              onClick={() => onCategoryChange('all')}
            >
              {t('common.all')}
            </Button>
            {CATEGORIES.map((item) => {
              const active = category === item.value;
              return (
                <Button
                  key={item.value}
                  size="sm"
                  variant={active ? 'primary' : 'ghost'}
                  aria-pressed={active}
                  onClick={() => onCategoryChange(active ? 'all' : item.value)}
                >
                  {t(item.labelKey)}
                </Button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {t('explore.difficultyFilter')}
          </p>
          <div
            role="group"
            aria-label={t('explore.difficultyFilter')}
            className="flex flex-wrap gap-1.5"
          >
            <Button
              size="sm"
              variant={difficulty === 'all' ? 'primary' : 'ghost'}
              aria-pressed={difficulty === 'all'}
              onClick={() => onDifficultyChange('all')}
            >
              {t('common.all')}
            </Button>
            {DIFFICULTIES.map((item) => {
              const active = difficulty === item.value;
              return (
                <Button
                  key={item.value}
                  size="sm"
                  variant={active ? 'primary' : 'ghost'}
                  aria-pressed={active}
                  onClick={() => onDifficultyChange(active ? 'all' : item.value)}
                >
                  {t(item.labelKey)}
                </Button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            {t('explore.typeFilter')}
          </p>
          <div
            role="group"
            aria-label={t('explore.typeFilter')}
            className="flex flex-wrap gap-1.5"
          >
            <Button
              size="sm"
              variant={opportunityType === 'all' ? 'primary' : 'ghost'}
              aria-pressed={opportunityType === 'all'}
              onClick={() => onOpportunityTypeChange('all')}
            >
              {t('common.all')}
            </Button>
            {OPPORTUNITY_TYPES.map((item) => {
              const active = opportunityType === item.value;
              return (
                <Button
                  key={item.value}
                  size="sm"
                  variant={active ? 'primary' : 'ghost'}
                  aria-pressed={active}
                  onClick={() =>
                    onOpportunityTypeChange(active ? 'all' : item.value)
                  }
                >
                  {t(item.labelKey)}
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}
