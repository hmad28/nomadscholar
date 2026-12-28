import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import type { UserState } from '../types';
import { STORAGE_KEY } from '../utils/storage';
import { SquadsPage } from './SquadsPage';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => {
      store.clear();
    },
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
  };
}

function seedState(partial: Partial<UserState>) {
  const state: UserState = {
    profile: null,
    language: 'id',
    joinedSquadId: null,
    completedTrackIds: {},
    checkedStepIds: {},
    bookmarkedOpportunityIds: [],
    completedChecklistIds: [],
    ...partial,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderSquadsPage() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <SquadsPage />
      </AppProvider>
    </MemoryRouter>,
  );
}

function getLeaderboardOrder(): string[] {
  const rows = screen.getAllByTestId(/^squad-row-/);
  return rows.map((row) => row.getAttribute('data-testid') ?? '');
}

describe('SquadsPage (A3)', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('shows profile prompt card when profile is null and hides it when profile exists', () => {
    const { unmount } = renderSquadsPage();
    expect(
      screen.getByRole('heading', { name: 'Lengkapi profil penjelajahmu' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Buka dossier' })).toHaveAttribute(
      'href',
      '/dossier',
    );
    unmount();

    seedState({
      profile: {
        name: 'Alghifary',
        school: 'SMAN 1',
        interests: ['technology'],
      },
    });
    renderSquadsPage();
    expect(
      screen.queryByRole('heading', { name: 'Lengkapi profil penjelajahmu' }),
    ).not.toBeInTheDocument();
  });

  it('adds user XP to joined squad, reorders rankings, shows badge & toast, and restores order on leave', () => {
    seedState({
      completedTrackIds: {
        'tech-gb-tracker': '2026-12-28T01:00:00.000Z',
        'lead-sg-sdg': '2026-12-28T02:00:00.000Z',
        'lang-id-pitch': '2026-12-28T03:00:00.000Z',
      },
    });

    renderSquadsPage();

    const initialOrder = getLeaderboardOrder();
    expect(initialOrder[0]).toBe('squad-row-squad-garuda');
    expect(initialOrder[initialOrder.length - 1]).toBe('squad-row-squad-rinjani');

    const rinjaniRow = screen.getByTestId('squad-row-squad-rinjani');
    expect(rinjaniRow).toHaveTextContent('410 XP');

    fireEvent.click(
      within(rinjaniRow).getByRole('button', {
        name: 'Gabung squad Rinjani Rangers',
      }),
    );

    const updatedOrder = getLeaderboardOrder();
    expect(updatedOrder[0]).toBe('squad-row-squad-rinjani');

    const updatedRinjaniRow = screen.getByTestId('squad-row-squad-rinjani');
    expect(updatedRinjaniRow).toHaveTextContent('1.010 XP');
    expect(within(updatedRinjaniRow).getAllByText('Squad kamu').length).toBeGreaterThan(0);

    const statusRegion = screen.getByRole('status');
    expect(statusRegion).toHaveAttribute('aria-live', 'polite');
    expect(statusRegion).toHaveTextContent(/Kamu bergabung dengan squad/i);

    fireEvent.click(
      within(updatedRinjaniRow).getByRole('button', {
        name: 'Keluar dari squad Rinjani Rangers',
      }),
    );

    const restoredOrder = getLeaderboardOrder();
    expect(restoredOrder[0]).toBe('squad-row-squad-garuda');
    expect(restoredOrder[restoredOrder.length - 1]).toBe('squad-row-squad-rinjani');
    expect(screen.getByTestId('squad-row-squad-rinjani')).toHaveTextContent('410 XP');
    expect(statusRegion).toHaveTextContent(/Kamu keluar dari squad/i);
  });
});
