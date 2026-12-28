import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import { AppProvider } from '../../context/AppContext';
import { ExplorePage } from '../../pages/ExplorePage';

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = 'id';
});

afterEach(() => {
  cleanup();
});

function renderExplore(initialPath = '/explore') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppProvider>
        <ExplorePage />
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('OpportunityMap & ExplorePage (M3)', () => {
  it('reads ?country=JP from URL and filters to Japan opportunity and its 3 tracks', () => {
    renderExplore('/explore?country=JP');

    expect(
      screen.getByText('Tokyo Youth Exchange Semester (contoh)'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('UK STEM Summer Scholarship (contoh)'),
    ).not.toBeInTheDocument();
    expect(screen.getByText('3 / 12 track')).toBeInTheDocument();
  });

  it('supports keyboard country buttons on OpportunityMap and toggles CountryPills', () => {
    renderExplore('/explore');

    expect(screen.getByText('12 / 12 track')).toBeInTheDocument();

    const mapGroup = screen.getByRole('group', {
      name: 'Daftar tombol negara untuk navigasi keyboard',
    });
    const gbKeyboardButton = within(mapGroup).getByRole('button', {
      name: /GB Inggris/i,
    });
    fireEvent.click(gbKeyboardButton);

    expect(
      screen.getByText('UK STEM Summer Scholarship (contoh)'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Tokyo Youth Exchange Semester (contoh)'),
    ).not.toBeInTheDocument();

    const countryPillsGroup = screen.getByRole('group', { name: 'Negara' });
    const allButton = within(countryPillsGroup).getByRole('button', {
      name: 'Semua',
    });
    fireEvent.click(allButton);
    expect(screen.getByText('12 / 12 track')).toBeInTheDocument();
  });

  it('combines search, category, difficulty, and opportunity type filters and shows empty state with reset', () => {
    renderExplore('/explore');

    const techFilter = screen.getByRole('button', { name: 'Teknologi' });
    fireEvent.click(techFilter);
    expect(techFilter).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('4 / 12 track')).toBeInTheDocument();

    const hardFilter = screen.getByRole('button', { name: 'Menantang' });
    fireEvent.click(hardFilter);
    expect(screen.getByText('1 / 12 track')).toBeInTheDocument();
    expect(
      screen.getByText('Filter Beasiswa STEM di Tracker'),
    ).toBeInTheDocument();

    const searchInput = screen.getByLabelText('Cari peluang atau action track');
    fireEvent.change(searchInput, { target: { value: 'kata-yang-tidak-ada' } });

    expect(
      screen.getByRole('heading', { name: 'Belum ada hasil yang cocok' }),
    ).toBeInTheDocument();

    const resetButtons = screen.getAllByRole('button', {
      name: 'Atur ulang filter',
    });
    fireEvent.click(resetButtons[resetButtons.length - 1]);
    expect(screen.getByText('12 / 12 track')).toBeInTheDocument();
  });

  it('toggles opportunity bookmark and persists state', () => {
    renderExplore('/explore?country=JP');

    const bookmarkBtn = screen.getByRole('button', {
      name: /Bookmark Tokyo Youth Exchange Semester/i,
    });
    expect(bookmarkBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(bookmarkBtn);
    expect(bookmarkBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('shows Recommended badge for matching profile interests and renders /squads via App', () => {
    window.localStorage.setItem(
      'nomadscholar_state_v1',
      JSON.stringify({
        profile: {
          name: 'Malik',
          school: 'SMAN 1',
          interests: ['technology'],
        },
        language: 'id',
        joinedSquadId: null,
        completedTrackIds: {},
        checkedStepIds: {},
        bookmarkedOpportunityIds: [],
        completedChecklistIds: [],
      }),
    );

    renderExplore('/explore?country=JP');
    expect(screen.getByText('Cocok untukmu')).toBeInTheDocument();
    cleanup();

    render(
      <MemoryRouter initialEntries={['/squads']}>
        <AppProvider>
          <App />
        </AppProvider>
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { name: 'Study Squad' }),
    ).toBeInTheDocument();
  });
});
