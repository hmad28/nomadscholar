import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';
import { AppProvider } from '../../context/AppContext';
import { Badge, Button, Card, Modal, ProgressBar, Toast } from './index';

afterEach(() => {
  cleanup();
});

describe('UI primitives (M1)', () => {
  it('Button defaults to type="button", enforces >=44px min-height class, and handles click/disabled', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Simpan</Button>);

    const btn = screen.getByRole('button', { name: 'Simpan' });
    expect(btn).toHaveAttribute('type', 'button');
    expect(btn.className).toContain('min-h-11');

    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button disabled onClick={onClick}>
        Simpan
      </Button>,
    );
    expect(btn).toBeDisabled();
  });

  it('Badge maps technology, language, and leadership categories to accessible token classes', () => {
    render(
      <div>
        <Badge category="technology">Tech</Badge>
        <Badge category="language">Lang</Badge>
        <Badge category="leadership" mono>
          Lead
        </Badge>
      </div>,
    );

    expect(screen.getByText('Tech').className).toContain('text-sky-dark');
    expect(screen.getByText('Lang').className).toContain('text-teal-ink');
    expect(screen.getByText('Lead').className).toContain('text-amber-ink');
    expect(screen.getByText('Lead').className).toContain('font-mono');
  });

  it('Card renders requested semantic element and category accent', () => {
    render(
      <Card as="article" accent="technology" data-testid="sample-card">
        Isi kartu
      </Card>,
    );

    const card = screen.getByTestId('sample-card');
    expect(card.tagName).toBe('ARTICLE');
    expect(card.className).toContain('border-t-sky');
  });

  it('ProgressBar exposes role="progressbar" and clamps out-of-range or NaN values', () => {
    const { rerender } = render(
      <ProgressBar label="Readiness Jepang" value={145} max={100} showValue />,
    );

    const bar = screen.getByRole('progressbar', { name: 'Readiness Jepang' });
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('aria-valuenow', '100');
    expect(screen.getByText('100%')).toBeInTheDocument();

    rerender(<ProgressBar label="Readiness Jepang" value={-25} max={100} />);
    expect(bar).toHaveAttribute('aria-valuenow', '0');

    rerender(
      <ProgressBar label="Readiness Jepang" value={Number.NaN} max={0} />,
    );
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('aria-valuenow', '0');
  });

  it('Toast renders persistent aria-live polite region and supports dismissal', () => {
    const onDismiss = vi.fn();
    render(
      <Toast
        message="Visa Stamp berhasil diklaim"
        tone="success"
        xpDelta={150}
        onDismiss={onDismiss}
        autoHideMs={0}
      />,
    );

    const liveRegion = screen.getByRole('status');
    expect(liveRegion).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByText('Visa Stamp berhasil diklaim')).toBeInTheDocument();
    expect(screen.getByText('+150 XP')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Tutup notifikasi' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('Modal renders accessible dialog and closes on Escape key', () => {
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Profil Pelajar">
        <p>Konten profil</p>
      </Modal>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Profil Pelajar' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Modal preserves focus on inner input when onClose reference changes on parent re-render', () => {
    const firstOnClose = vi.fn();
    const secondOnClose = vi.fn();
    const { rerender } = render(
      <Modal open onClose={firstOnClose} title="Edit Profil">
        <label htmlFor="nama-pelajar">Nama</label>
        <input id="nama-pelajar" type="text" defaultValue="Malik" />
      </Modal>,
    );

    const input = screen.getByLabelText('Nama');
    input.focus();
    expect(document.activeElement).toBe(input);

    rerender(
      <Modal open onClose={secondOnClose} title="Edit Profil">
        <label htmlFor="nama-pelajar">Nama</label>
        <input id="nama-pelajar" type="text" defaultValue="Malik Ibrahim" />
      </Modal>,
    );

    expect(document.activeElement).toBe(input);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(firstOnClose).not.toHaveBeenCalled();
    expect(secondOnClose).toHaveBeenCalledTimes(1);
  });
});

describe('App routing shell', () => {
  it('renders dynamic /tracks/:id route and fallback 404 route cleanly', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/tracks/tech-jp-budget']}>
        <AppProvider>
          <App />
        </AppProvider>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Detail action track' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('tech-jp-budget').length).toBeGreaterThan(0);
    unmount();

    render(
      <MemoryRouter initialEntries={['/rute-tidak-ada']}>
        <AppProvider>
          <App />
        </AppProvider>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Halaman tidak ditemukan' }),
    ).toBeInTheDocument();
    expect(screen.getByText('/rute-tidak-ada')).toBeInTheDocument();
  });
});
