import { useMemo, useState } from 'react';
import { Compass, RotateCcw, SearchX } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import {
  CountryPills,
  FilterBar,
  OpportunityCard,
  OpportunityMap,
} from '../components/explore';
import { Badge, Button, Card } from '../components/ui';
import { countries } from '../data/countries';
import { opportunities } from '../data/opportunities';
import { tracks } from '../data/tracks';
import { useApp } from '../hooks/useApp';
import type {
  Category,
  CountryCode,
  Difficulty,
  OpportunityType,
} from '../types';

const VALID_COUNTRIES = new Set<CountryCode>(['ID', 'JP', 'GB', 'SG']);
const COUNTRY_BY_CODE = new Map(countries.map((c) => [c.code, c]));
const TRACK_BY_ID = new Map(tracks.map((item) => [item.id, item]));

function parseCountryParam(raw: string | null): CountryCode | 'all' {
  if (!raw) return 'all';
  const upper = raw.toUpperCase();
  return VALID_COUNTRIES.has(upper as CountryCode)
    ? (upper as CountryCode)
    : 'all';
}

export function ExplorePage() {
  const { t, L } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [opportunityType, setOpportunityType] = useState<
    OpportunityType | 'all'
  >('all');

  const selectedCountry = parseCountryParam(searchParams.get('country'));

  function handleSelectCountry(code: CountryCode | 'all') {
    const next = new URLSearchParams(searchParams);
    if (code === 'all') {
      next.delete('country');
    } else {
      next.set('country', code);
    }
    setSearchParams(next, { replace: true });
  }

  function handleMapCountryClick(code: CountryCode) {
    handleSelectCountry(selectedCountry === code ? 'all' : code);
  }

  function handleReset() {
    setSearch('');
    setCategory('all');
    setDifficulty('all');
    setOpportunityType('all');
    handleSelectCountry('all');
  }

  const hasActiveFilters =
    selectedCountry !== 'all' ||
    search.trim() !== '' ||
    category !== 'all' ||
    difficulty !== 'all' ||
    opportunityType !== 'all';

  const filteredResults = useMemo(() => {
    const query = search.trim().toLowerCase();

    return opportunities
      .map((opp) => {
        const country = COUNTRY_BY_CODE.get(opp.countryCode);
        if (!country) return null;
        if (selectedCountry !== 'all' && opp.countryCode !== selectedCountry) {
          return null;
        }
        if (opportunityType !== 'all' && opp.type !== opportunityType) {
          return null;
        }

        const oppMatchesQuery =
          !query ||
          L(opp.title).toLowerCase().includes(query) ||
          L(opp.summary).toLowerCase().includes(query) ||
          L(country.name).toLowerCase().includes(query) ||
          country.city.toLowerCase().includes(query) ||
          country.code.toLowerCase().includes(query);

        const oppTracks = opp.trackIds
          .map((id) => TRACK_BY_ID.get(id))
          .filter((item): item is NonNullable<typeof item> => Boolean(item))
          .filter((track) => {
            if (category !== 'all' && track.category !== category) {
              return false;
            }
            if (difficulty !== 'all' && track.difficulty !== difficulty) {
              return false;
            }
            if (!query || oppMatchesQuery) {
              return true;
            }
            return (
              L(track.title).toLowerCase().includes(query) ||
              L(track.objective).toLowerCase().includes(query)
            );
          });

        if (oppTracks.length === 0) {
          return null;
        }

        return { opportunity: opp, country, tracks: oppTracks };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [selectedCountry, opportunityType, category, difficulty, search, L]);

  const totalMatchingTracks = filteredResults.reduce(
    (sum, item) => sum + item.tracks.length,
    0,
  );

  return (
    <div className="space-y-6">
      <Card as="section" accent="navy" padding="lg">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="navy" icon={<Compass className="h-3.5 w-3.5" />}>
            {t('nav.explore')}
          </Badge>
          <Badge tone="neutral" mono>
            {t('common.sample')}
          </Badge>
          <Badge tone="teal" mono>
            {totalMatchingTracks} / {tracks.length}{' '}
            {L({ id: 'track', en: 'tracks' })}
          </Badge>
        </div>

        <h1 className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">
          {t('explore.heading')}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {L({
            id: 'Pilih negara di peta atau filter kategori, tingkat kesulitan, dan jenis peluang untuk menyiapkan langkahmu.',
            en: 'Pick a country on the map or filter by category, difficulty, and opportunity type to plan your steps.',
          })}
        </p>

        <div className="mt-5">
          <CountryPills
            selected={selectedCountry}
            onSelect={handleSelectCountry}
          />
        </div>
      </Card>

      <OpportunityMap
        selectedCountry={selectedCountry}
        onSelectCountry={handleMapCountryClick}
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        opportunityType={opportunityType}
        onOpportunityTypeChange={setOpportunityType}
        hasActiveFilters={hasActiveFilters}
        onReset={handleReset}
      />

      {filteredResults.length > 0 ? (
        <div className="space-y-6">
          {filteredResults.map(({ opportunity, country, tracks: oppTracks }) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              country={country}
              tracks={oppTracks}
            />
          ))}
        </div>
      ) : (
        <Card as="section" padding="lg" className="text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-ink-muted">
            <SearchX className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-heading text-lg font-bold text-ink">
            {t('explore.emptyHeading')}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {t('explore.emptyDescription')}
          </p>
          <div className="mt-5 flex justify-center">
            <Button
              variant="primary"
              leftIcon={<RotateCcw className="h-4 w-4" />}
              onClick={handleReset}
            >
              {t('explore.resetFilters')}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
