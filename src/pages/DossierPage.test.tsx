import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import { checklist } from '../data/checklist';
import type { UserState } from '../types';
import { STORAGE_KEY } from '../utils/storage';
import { DossierPage } from './DossierPage';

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

function renderDossierPage() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <DossierPage />
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('DossierPage (A4)', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('shows profile prompt card when profile is null and hides it when profile exists', () => {
    const { unmount } = renderDossierPage();
    expect(
      screen.getByRole('heading', { name: 'Lengkapi profil penjelajahmu' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Isi profil' })).toHaveAttribute(
      'href',
      '/about',
    );
    unmount();

    seedState({
      profile: {
        name: 'Alghifary',
        school: 'SMAN 1',
        interests: ['technology'],
      },
    });
    renderDossierPage();
    expect(
      screen.queryByRole('heading', { name: 'Lengkapi profil penjelajahmu' }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Alghifary')).toBeInTheDocument();
    expect(screen.getByText('SMAN 1')).toBeInTheDocument();
  });

  it('shows empty bookmark prompt linking to /explore when no opportunities are bookmarked', () => {
    renderDossierPage();

    expect(
      screen.getByText('Bookmark peluang untuk melihat kesiapanmu.'),
    ).toBeInTheDocument();
    const exploreLinks = screen.getAllByRole('link', { name: /Jelajahi peluang/i });
    expect(exploreLinks.some((link) => link.getAttribute('href') === '/explore')).toBe(
      true,
    );
  });

  it('updates ReadinessRing immediately when checking items in GlobalChecklist', () => {
    seedState({
      bookmarkedOpportunityIds: ['opp-jp-exchange'],
    });
    renderDossierPage();

    const globalRing = screen.getByRole('progressbar', {
      name: 'Kesiapan keseluruhan',
    });
    const oppContainer = screen.getByTestId('bookmark-readiness-opp-jp-exchange');
    const oppRing = within(oppContainer).getByRole('progressbar');

    expect(globalRing).toHaveAttribute('aria-valuenow', '0');
    expect(oppRing).toHaveAttribute('aria-valuenow', '0');

    const firstItemLabel = checklist[0].label.id;
    fireEvent.click(screen.getByLabelText(firstItemLabel));

    // 1/6 docs * 30% = 5%
    expect(globalRing).toHaveAttribute('aria-valuenow', '5');
    expect(oppRing).toHaveAttribute('aria-valuenow', '5');
  });

  it('reflects completed tracks as unlocked Visa Stamps with updated XP and links locked stamps to /tracks/:id', () => {
    seedState({
      profile: {
        name: 'Alghifary',
        school: 'SMAN 1',
        interests: ['technology'],
      },
      completedTrackIds: {
        'tech-jp-budget': '2026-12-28T03:00:00.000Z',
        'lang-jp-greetings': '2026-12-28T04:00:00.000Z',
      },
      joinedSquadId: 'squad-garuda',
    });
    renderDossierPage();

    // 150 + 100 = 250 XP
    expect(screen.getByTestId('dossier-total-xp')).toHaveTextContent('250 XP');
    expect(screen.getByText('Garuda Voyagers')).toBeInTheDocument();
    expect(screen.getByTestId('visa-stamp-tech-jp-budget')).toHaveAttribute(
      'data-unlocked',
      'true',
    );
    expect(screen.getByTestId('visa-stamp-lead-jp-team')).toHaveAttribute(
      'data-unlocked',
      'false',
    );

    const lockedStampLink = screen.getByRole('link', {
      name: /Manajemen Waktu Tim Lintas Zona Waktu/i,
    });
    expect(lockedStampLink).toHaveAttribute('href', '/tracks/lead-jp-team');
  });

  it('opens confirmation modal before clearing local data and only calls resetAll after confirmation', () => {
    seedState({
      profile: {
        name: 'Alghifary',
        school: 'SMAN 1',
        interests: ['technology'],
      },
      completedTrackIds: {
        'tech-jp-budget': '2026-12-28T03:00:00.000Z',
      },
      completedChecklistIds: ['paspor'],
      bookmarkedOpportunityIds: ['opp-jp-exchange'],
    });
    renderDossierPage();

    expect(screen.getByTestId('dossier-total-xp')).toHaveTextContent('150 XP');

    // Open modal and cancel first
    fireEvent.click(
      screen.getByRole('button', { name: /Hapus data di perangkat ini/i }),
    );
    const dialog = screen.getByRole('dialog', {
      name: /Hapus semua data di perangkat ini\?/i,
    });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Batal' }));
    expect(screen.getByTestId('dossier-total-xp')).toHaveTextContent('150 XP');

    // Open modal and confirm reset
    fireEvent.click(
      screen.getByRole('button', { name: /Hapus data di perangkat ini/i }),
    );
    const confirmDialog = screen.getByRole('dialog', {
      name: /Hapus semua data di perangkat ini\?/i,
    });
    fireEvent.click(
      within(confirmDialog).getByRole('button', { name: 'Ya, hapus data' }),
    );

    expect(screen.getByTestId('dossier-total-xp')).toHaveTextContent('0 XP');
    expect(
      screen.getByRole('heading', { name: 'Lengkapi profil penjelajahmu' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Bookmark peluang untuk melihat kesiapanmu.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      /Seluruh data di perangkat ini berhasil dihapus/i,
    );
  });
});
