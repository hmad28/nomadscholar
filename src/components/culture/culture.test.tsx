import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { cultureScenarios } from '../../data/culture';
import { CultureCoach } from './CultureCoach';
import { DailyPhrase } from './DailyPhrase';
import { PhraseList } from './PhraseList';
import { ScenarioCard } from './ScenarioCard';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => store.delete(key),
    setItem: (key: string, value: string) => store.set(key, String(value)),
  };
}

beforeEach(() => {
  vi.stubGlobal('localStorage', createMemoryStorage());
  document.documentElement.lang = 'id';
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderCulture(ui: React.ReactNode) {
  return render(
    <MemoryRouter>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>,
  );
}

describe('Culture Coach components (S3)', () => {
  it('shows correct and incorrect feedback with the selected option state', () => {
    const scenario = cultureScenarios[0];
    renderCulture(<ScenarioCard scenario={scenario} />);

    const correctOption = screen.getByRole('button', {
      name: scenario.options[0].text.id,
    });
    fireEvent.click(correctOption);

    expect(correctOption).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Pilihan ini sesuai untuk situasi tersebut.',
    );
    expect(screen.getByRole('status')).toHaveTextContent(
      scenario.options[0].feedback.id,
    );

    const incorrectOption = screen.getByRole('button', {
      name: scenario.options[1].text.id,
    });
    fireEvent.click(incorrectOption);

    expect(incorrectOption).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent(
      'Pilihan ini bisa diperbaiki. Coba lagi.',
    );
  });

  it('cycles to another scenario and resets the selected answer', () => {
    renderCulture(<CultureCoach />);

    const firstSituation = cultureScenarios[0].situation.id;
    expect(screen.getByText(firstSituation)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Coba skenario lain' }),
    );

    expect(
      screen.queryByText(firstSituation),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(cultureScenarios[1].situation.id),
    ).toBeInTheDocument();
  });

  it('filters Culture Coach scenarios and phrases to the requested country', () => {
    renderCulture(
      <>
        <CultureCoach countryCode="JP" />
        <PhraseList countryCode="JP" />
      </>,
    );

    expect(
      screen.getByText(cultureScenarios[2].situation.id),
    ).toBeInTheDocument();
    expect(screen.getByText('Jepang')).toBeInTheDocument();
    expect(screen.queryByText('Indonesia')).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Coba skenario lain' }),
    );
    expect(
      screen.getByText(cultureScenarios[3].situation.id),
    ).toBeInTheDocument();
  });

  it('renders localized phrases and can rotate the daily phrase', () => {
    renderCulture(
      <>
        <PhraseList />
        <DailyPhrase />
      </>,
    );

    expect(screen.getAllByText(/Cara membaca/).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Selamat pagi').length).toBeGreaterThan(0);

    const initialPhrase = screen
      .getByTestId('daily-phrase-text')
      .textContent;
    const nextButton = screen.getByRole('button', { name: 'Frasa lain' });
    fireEvent.click(nextButton);

    expect(screen.getByTestId('daily-phrase-text').textContent).not.toBe(
      initialPhrase,
    );
  });
});
