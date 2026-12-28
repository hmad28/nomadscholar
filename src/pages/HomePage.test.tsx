import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageToggle } from '../components/layout/LanguageToggle';
import { AppProvider } from '../context/AppContext';
import { HomePage } from './HomePage';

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

function renderHomePage() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <HomePage />
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('HomePage (S3)', () => {
  it('renders the bilingual hero, five-step journey, and working CTA links', () => {
    renderHomePage();

    expect(
      screen.getByRole('heading', {
        name: 'Temukan peluangmu. Bangun kesiapanmu.',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Jelajahi peluang' })).toHaveAttribute(
      'href',
      '/explore',
    );
    expect(screen.getByRole('link', { name: 'Buka dossier' })).toHaveAttribute(
      'href',
      '/dossier',
    );
    expect(
      screen.getByRole('heading', { name: 'Mulai dalam lima langkah' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Peta peluang' }),
    ).toBeInTheDocument();
  });

  it('updates visible Culture Coach copy when language changes', () => {
    render(
      <MemoryRouter>
        <AppProvider>
          <LanguageToggle />
          <HomePage />
        </AppProvider>
      </MemoryRouter>,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Bahasa Inggris' }),
    );
    expect(
      screen.getByRole('heading', {
        name: 'Find your opportunity. Build your readiness.',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Try another scenario' }),
    ).toBeInTheDocument();
  });
});
