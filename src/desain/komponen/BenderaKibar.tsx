import type { CSSProperties } from 'react';

const IRIS = 18;

/** Bendera yang berkibar di tiangnya. Gambarnya dibagi menjadi irisan tegak yang naik turun bergantian. */
export function BenderaKibar({ src, lebar, alt = '' }: { src: string; lebar: number; alt?: string }) {
  const w = lebar / IRIS;
  return (
    <span
      className="kibar"
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      style={{ width: lebar, height: lebar * 0.75 }}
    >
      {Array.from({ length: IRIS }, (_, i) => (
        <i
          key={i}
          style={
            {
              left: i * w,
              width: w + 0.6,
              backgroundImage: `url(${src})`,
              backgroundSize: `${lebar}px ${lebar * 0.75}px`,
              backgroundPosition: `${-i * w}px 0`,
              '--naik': `${((i / IRIS) * lebar * 0.075).toFixed(2)}px`,
              '--jeda': `${((i / IRIS) * -1.7 - 1).toFixed(2)}s`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
