import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';
import { AppProvider } from '../context/AppContext';
import { TrackDetailPage } from './TrackDetailPage';

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = 'id';
});

afterEach(() => {
  cleanup();
});

function renderTrackDetail(path = '/tracks/tech-jp-budget') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppProvider>
        <Routes>
          <Route path="/tracks/:id" element={<TrackDetailPage />} />
        </Routes>
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('TrackDetailPage, StepChecklist, and ClaimPanel (M4)', () => {
  it('keeps Claim Visa Stamp disabled until all steps are checked, then awards XP and persists to localStorage', () => {
    renderTrackDetail('/tracks/tech-jp-budget');

    expect(
      screen.getByRole('heading', { name: 'Simulasi Biaya Hidup Tokyo' }),
    ).toBeInTheDocument();

    const claimButton = screen.getByRole('button', {
      name: 'Klaim Visa Stamp',
    });
    expect(claimButton).toBeDisabled();

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(4);
    for (const box of checkboxes) {
      fireEvent.click(box);
    }

    expect(claimButton).toBeEnabled();
    fireEvent.click(claimButton);

    expect(screen.getByText('Track selesai')).toBeInTheDocument();
    expect(
      screen.getByText('Action track selesai. Visa Stamp ditambahkan.'),
    ).toBeInTheDocument();
    expect(screen.getAllByText('+150 XP').length).toBeGreaterThan(0);

    const saved = JSON.parse(
      window.localStorage.getItem('nomadscholar_state_v1') ?? '{}',
    );
    expect(saved.completedTrackIds?.['tech-jp-budget']).toBeTruthy();
  });

  it('renders CostCalculator for budget track and CultureCoach + PhraseList for culture-coach track', () => {
    const { unmount } = renderTrackDetail('/tracks/tech-jp-budget');
    expect(
      screen.getByRole('heading', { name: /Kalkulator Biaya Hidup/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Lengkapi profil penjelajahmu' }),
    ).toBeInTheDocument();
    unmount();

    renderTrackDetail('/tracks/lang-jp-greetings');
    expect(
      screen.getByRole('region', { name: 'Culture Coach' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Frasa penting' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Ohayou gozaimasu')).toBeInTheDocument();
  });

  it('renders friendly not-found state for invalid track ID and wires /dossier in App', () => {
    const { unmount } = renderTrackDetail('/tracks/id-tidak-valid');
    expect(
      screen.getByRole('heading', { name: 'Action track tidak ditemukan.' }),
    ).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/dossier']}>
        <AppProvider>
          <App />
        </AppProvider>
      </MemoryRouter>,
    );
    expect(
      screen.getByRole('heading', { name: 'Dossier saya' }),
    ).toBeInTheDocument();
  });
});
