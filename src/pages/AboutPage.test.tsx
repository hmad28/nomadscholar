import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import { AboutPage } from './AboutPage';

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

describe('AboutPage (S4)', () => {
  it('renders YEN challenges, feature mapping table, privacy, and profile form', () => {
    render(
      <MemoryRouter>
        <AppProvider>
          <AboutPage />
        </AppProvider>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'Tentang YEN' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pemetaan fitur brief' })).toBeInTheDocument();
    expect(screen.getByRole('table').querySelectorAll('tbody tr')).toHaveLength(5);
    expect(screen.getByText('Privasi data')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Lengkapi profil penjelajah' }),
    ).toBeInTheDocument();
  });
});
