import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { STORAGE_KEY } from '../../utils/storage';
import { CostCalculator } from './CostCalculator';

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

function renderCalculator(defaultCountryId?: 'ID' | 'JP' | 'GB' | 'SG') {
  return render(
    <AppProvider>
      <CostCalculator defaultCountryId={defaultCountryId} />
    </AppProvider>,
  );
}

describe('CostCalculator (A3)', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('defaults to a non-ID country when no defaultCountryId is provided and respects provided prop', () => {
    const { unmount } = renderCalculator();
    const countrySelect = screen.getByLabelText('Negara tujuan');
    expect(countrySelect).toHaveValue('JP');
    unmount();

    renderCalculator('GB');
    expect(screen.getByLabelText('Negara tujuan')).toHaveValue('GB');
  });

  it('displays sample estimate label and wraps results in aria-live="polite"', () => {
    renderCalculator('JP');

    expect(screen.getByText('Estimasi contoh')).toBeInTheDocument();
    expect(
      screen.getByText(/estimasi contoh untuk simulasi belajar/i),
    ).toBeInTheDocument();

    const liveRegion = document.querySelector('[aria-live="polite"]');
    expect(liveRegion).not.toBeNull();
    expect(liveRegion).toHaveTextContent(/Rincian biaya per bulan/i);
  });

  it('sanitizes empty, non-numeric, and negative inputs without producing NaN', () => {
    const { container } = renderCalculator('JP');

    const monthsInput = screen.getByLabelText('Lama tinggal (bulan)');
    const stipendInput = screen.getByLabelText('Tunjangan per bulan (IDR)');

    fireEvent.change(monthsInput, { target: { value: '' } });
    fireEvent.change(stipendInput, { target: { value: '' } });
    expect(container.textContent).not.toContain('NaN');
    expect(screen.getByText(/Lama tinggal kosong/i)).toBeInTheDocument();
    expect(screen.getByText(/Tunjangan kosong/i)).toBeInTheDocument();

    fireEvent.change(monthsInput, { target: { value: 'abc' } });
    fireEvent.change(stipendInput, { target: { value: 'bukan-angka' } });
    expect(container.textContent).not.toContain('NaN');
    expect(screen.getByText(/Masukkan angka lama tinggal yang valid/i)).toBeInTheDocument();
    expect(screen.getByText(/Masukkan angka tunjangan yang valid/i)).toBeInTheDocument();

    fireEvent.change(monthsInput, { target: { value: '-4' } });
    fireEvent.change(stipendInput, { target: { value: '-500000' } });
    expect(container.textContent).not.toContain('NaN');
    expect(screen.getByText(/Lama tinggal minimal 1 bulan/i)).toBeInTheDocument();
    expect(screen.getByText(/Tunjangan tidak boleh negatif/i)).toBeInTheDocument();
  });

  it('updates cost total and switches surplus/shortfall status cleanly', () => {
    renderCalculator('ID');

    const monthsInput = screen.getByLabelText('Lama tinggal (bulan)');
    const stipendInput = screen.getByLabelText('Tunjangan per bulan (IDR)');

    fireEvent.change(monthsInput, { target: { value: '1' } });
    fireEvent.change(stipendInput, { target: { value: '0' } });
    expect(screen.getByText('Kekurangan dana')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Hemat/i }));
    fireEvent.change(stipendInput, { target: { value: '10000000' } });
    expect(screen.getByText('Sisa dana (surplus)')).toBeInTheDocument();
  });

  it('renders English sample estimate label when language is set to EN', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: null,
        language: 'en',
        joinedSquadId: null,
        completedTrackIds: {},
        checkedStepIds: {},
        bookmarkedOpportunityIds: [],
        completedChecklistIds: [],
      }),
    );

    renderCalculator('SG');
    expect(screen.getByText('Sample estimate')).toBeInTheDocument();
    expect(screen.getByLabelText('Destination country')).toHaveValue('SG');
  });
});
