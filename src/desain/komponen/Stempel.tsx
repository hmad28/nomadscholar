import type { WarnaStempel } from '../data/langkah';
import { useBahasa } from '../bahasa';

interface Props {
  label: string;
  city?: string;
  date?: string;
  cat?: WarnaStempel;
  locked?: boolean;
}

const WARNA: Record<WarnaStempel, string> = {
  technology: '#5B2FD6',
  language: '#0B6E57',
  leadership: '#B3261A',
};

export function Stempel({ label, city = '', date = '', cat = 'technology', locked = false }: Props) {
  const { tr } = useBahasa();
  const v = {
    label,
    city,
    date,
    color: locked ? '#7F5F74' : WARNA[cat],
    rot: locked ? 0 : -5,
    open: !locked,
    w: locked ? 2.5 : 5,
    dash: locked ? '9 8' : 'none',
    size: label.length > 6 ? 25 : 32,
    alt: tr(locked ? 'Stempel {label}, belum didapat' : 'Stempel {label}', { label }),
  };
  return (
    <div
      style={{
        width: '100%',
        maxWidth: '200px',
        aspectRatio: '1',
        margin: '0 auto',
        color: v.color,
        transform: `rotate(${v.rot}deg)`,
      }}
    >
      <svg
        className="cp"
        role="img"
        aria-label={v.alt}
        viewBox="0 0 200 200"
        style={{ display: 'block', width: '100%', height: '100%', overflow: 'visible' }}
      >
        <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" strokeWidth={v.w} strokeDasharray={v.dash} />
        {v.open && (
          <>
            <circle cx="100" cy="100" r="82" fill="none" stroke="currentColor" strokeWidth="2" />
            <path
              d="M42 62c18-14 38-20 58-20s40 6 58 20M42 138c18 14 38 20 58 20s40-6 58-20M100 18v24M100 158v24M18 76h164M18 124h164"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <text
              x="100"
              y="66"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="'Figtree', sans-serif"
              fontWeight="700"
              fontSize="15"
            >
              {v.city}
            </text>
            <text
              x="100"
              y="146"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="'Figtree', sans-serif"
              fontWeight="600"
              fontSize="14"
            >
              {v.date}
            </text>
          </>
        )}
        <text
          x="100"
          y="111"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="'Bricolage Grotesque', sans-serif"
          fontWeight="800"
          fontSize={v.size}
        >
          {v.label}
        </text>
      </svg>
    </div>
  );
}
