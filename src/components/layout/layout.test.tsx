import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../App';
import { AppProvider } from '../../context/AppContext';

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = 'id';
});

afterEach(() => {
  cleanup();
});

function renderApp(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppProvider>
        <App />
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('Global layout, language toggle, and routing (M2)', () => {
  it('switches navigation, headings, footer, and document lang between ID and EN without reload', () => {
    renderApp('/');

    expect(document.documentElement.lang).toBe('id');
    expect(
      screen.getByRole('heading', {
        name: 'Temukan peluangmu. Bangun kesiapanmu.',
      }),
    ).toBeInTheDocument();
    for (const link of screen.getAllByRole('link', { name: 'Beranda' })) {
      expect(link).toHaveAttribute('aria-current', 'page');
    }

    const idButton = screen.getByRole('button', { name: 'Bahasa Indonesia' });
    const enButton = screen.getByRole('button', { name: 'Bahasa Inggris' });
    expect(idButton).toHaveAttribute('aria-pressed', 'true');
    expect(enButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(enButton);

    expect(document.documentElement.lang).toBe('en');
    expect(
      screen.getByRole('heading', {
        name: 'Find your opportunity. Build your readiness.',
      }),
    ).toBeInTheDocument();
    for (const link of screen.getAllByRole('link', { name: 'Home' })) {
      expect(link).toHaveAttribute('aria-current', 'page');
    }
    expect(
      screen.getAllByRole('link', { name: 'Explore opportunities' }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText('Opportunity and cost figures shown are samples.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Display language updated.'),
    ).toBeInTheDocument();
  });

  it('keeps desktop nav and mobile nav mutually exclusive by breakpoint classes and exposes skip link', () => {
    renderApp('/explore');

    const skipLink = screen.getByRole('link', { name: 'Lewati ke konten' });
    expect(skipLink).toHaveAttribute('href', '#main-content');

    const desktopNav = screen.getByRole('navigation', { name: 'Navigasi utama' });
    const mobileNav = screen.getByRole('navigation', {
      name: 'Navigasi seluler',
    });

    expect(desktopNav.className).toContain('hidden');
    expect(desktopNav.className).toContain('lg:flex');
    expect(mobileNav.className).toContain('lg:hidden');

    const activeExploreLinks = screen.getAllByRole('link', {
      name: 'Jelajahi peluang',
    });
    expect(activeExploreLinks).toHaveLength(2);
    for (const link of activeExploreLinks) {
      expect(link).toHaveAttribute('aria-current', 'page');
    }
  });

  it('opens and closes the coordinator sample summary modal from Footer', () => {
    renderApp('/');

    fireEvent.click(
      screen.getByRole('button', { name: /Ringkasan pengurus/i }),
    );
    expect(
      screen.getByRole('dialog', { name: 'Ringkasan Pengurus YEN (Contoh)' }),
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: 'Ringkasan Pengurus YEN (Contoh)' }),
    ).not.toBeInTheDocument();
  });

  it('renders bilingual 404 page for unknown routes', () => {
    renderApp('/halaman-palsu');

    expect(
      screen.getByRole('heading', { name: 'Halaman tidak ditemukan' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Bahasa Inggris' }));
    expect(
      screen.getByRole('heading', { name: 'Page not found' }),
    ).toBeInTheDocument();
  });
});
