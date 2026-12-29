import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { useApp } from '../../hooks/useApp';
import { ProfileForm } from './ProfileForm';
import { ProfilePrompt } from './ProfilePrompt';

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

function renderProfile(ui: React.ReactNode) {
  return render(
    <MemoryRouter>
      <AppProvider>{ui}</AppProvider>
    </MemoryRouter>,
  );
}

function LanguageControl() {
  const { setLanguage } = useApp();
  return (
    <button type="button" onClick={() => setLanguage('en')}>
      Switch language
    </button>
  );
}

beforeEach(() => {
  vi.stubGlobal('localStorage', createMemoryStorage());
  document.documentElement.lang = 'id';
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('Profile components (S4)', () => {
  it('updates profile copy when the app language changes', () => {
    renderProfile(
      <>
        <LanguageControl />
        <ProfileForm />
      </>,
    );

    expect(
      screen.getByRole('heading', { name: 'Lengkapi profil penjelajah' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Switch language' }));

    expect(
      screen.getByRole('heading', { name: 'Complete your explorer profile' }),
    ).toBeInTheDocument();
  });

  it('rejects empty required fields and focuses the name field', () => {
    renderProfile(<ProfileForm />);

    fireEvent.click(screen.getByRole('button', { name: 'Simpan profil' }));

    expect(screen.getByText('Nama perlu diisi.')).toBeInTheDocument();
    expect(screen.getByText('Asal sekolah perlu diisi.')).toBeInTheDocument();
    expect(screen.getByText('Pilih minimal satu minat.')).toBeInTheDocument();
    expect(screen.getByLabelText('Nama')).toHaveFocus();
  });

  it('saves a complete profile', () => {
    const onSaved = vi.fn();
    renderProfile(
      <>
        <ProfileForm onSaved={onSaved} />
        <ProfilePrompt />
      </>,
    );

    fireEvent.change(screen.getByLabelText('Nama'), { target: { value: 'Shilah' } });
    fireEvent.change(screen.getByLabelText('Asal sekolah'), { target: { value: 'SMAN 1' } });
    fireEvent.click(screen.getByLabelText('Teknologi'));
    fireEvent.click(screen.getByRole('button', { name: 'Simpan profil' }));

    expect(onSaved).toHaveBeenCalledTimes(1);
  });
});
