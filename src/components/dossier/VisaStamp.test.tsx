import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProvider } from '../../context/AppContext';
import { tracks } from '../../data/tracks';
import { getStampTilt, VisaStamp } from './VisaStamp';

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

const sampleTrack = tracks.find((item) => item.id === 'tech-jp-budget');
if (!sampleTrack) {
  throw new Error('Expected track tech-jp-budget to exist in seed data');
}

describe('VisaStamp (A4)', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('computes a deterministic tilt within ±6 degrees for the same track ID', () => {
    const first = getStampTilt(sampleTrack.id);
    const second = getStampTilt(sampleTrack.id);

    expect(first).toBe(second);
    expect(first).toBeGreaterThanOrEqual(-6);
    expect(first).toBeLessThanOrEqual(6);

    for (const track of tracks) {
      const angle = getStampTilt(track.id);
      expect(angle).toBeGreaterThanOrEqual(-6);
      expect(angle).toBeLessThanOrEqual(6);
      expect(angle).toBe(getStampTilt(track.id));
    }
  });

  it('keeps the exact same transform across re-renders for the same track ID', () => {
    const { rerender } = render(
      <AppProvider>
        <VisaStamp track={sampleTrack} countryCode="JP" unlocked={false} />
      </AppProvider>,
    );

    const outer = screen.getByTestId(`visa-stamp-${sampleTrack.id}`);
    const stampCircle = outer.firstElementChild;
    expect(stampCircle).not.toBeNull();
    const initialTransform =
      stampCircle instanceof HTMLElement ? stampCircle.style.transform : '';
    expect(initialTransform).toMatch(/^rotate\(-?\d+deg\)$/);

    rerender(
      <AppProvider>
        <VisaStamp track={sampleTrack} countryCode="JP" unlocked />
      </AppProvider>,
    );

    const updatedCircle = screen.getByTestId(`visa-stamp-${sampleTrack.id}`).firstElementChild;
    expect(updatedCircle instanceof HTMLElement ? updatedCircle.style.transform : '').toBe(
      initialTransform,
    );
  });

  it('renders locked dashed silhouette and prefers-reduced-motion guard classes', () => {
    render(
      <AppProvider>
        <VisaStamp track={sampleTrack} countryCode="JP" unlocked={false} animateClaim />
      </AppProvider>,
    );

    const outer = screen.getByTestId(`visa-stamp-${sampleTrack.id}`);
    expect(outer).toHaveAttribute('data-unlocked', 'false');
    expect(outer.className).toContain('motion-reduce:transition-none');
    expect(outer.className).toContain('motion-reduce:transform-none');
    expect(outer.className).toContain('motion-reduce:animate-none');

    const stampCircle = outer.firstElementChild;
    expect(stampCircle?.className).toContain('border-dashed');
    expect(screen.getByText('Terkunci')).toBeInTheDocument();
    expect(screen.getByText(sampleTrack.stampLabel)).toBeInTheDocument();
  });

  it('renders unlocked category colors and formatted completion date', () => {
    render(
      <AppProvider>
        <VisaStamp
          track={sampleTrack}
          countryCode="JP"
          unlocked
          completedAt="2026-12-28T05:00:00.000Z"
          animateClaim
        />
      </AppProvider>,
    );

    const outer = screen.getByTestId(`visa-stamp-${sampleTrack.id}`);
    expect(outer).toHaveAttribute('data-unlocked', 'true');
    expect(outer.firstElementChild?.className).toContain('border-sky');
    expect(screen.getByText('Selesai')).toBeInTheDocument();
    expect(screen.getByText('JP')).toBeInTheDocument();
    expect(screen.getByText(/2026/)).toBeInTheDocument();
  });
});
