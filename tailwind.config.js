/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F2942',
          light: '#173A5E',
          dark: '#0A1C2E',
        },
        sky: {
          DEFAULT: '#2563EB',
          dark: '#1D4ED8',
          light: '#EFF6FF',
          border: '#BFDBFE',
        },
        teal: {
          DEFAULT: '#0D9488',
          ink: '#0F766E',
          light: '#F0FDFA',
          border: '#99F6E4',
        },
        amber: {
          DEFAULT: '#D97706',
          bright: '#F59E0B',
          ink: '#B45309',
          light: '#FFFBEB',
          border: '#FDE68A',
        },
        paper: '#F8FAFC',
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F1F5F9',
        },
        line: '#E2E8F0',
        ink: {
          DEFAULT: '#0F172A',
          muted: '#475569',
        },
        'ink-muted': '#475569',
      },
      fontFamily: {
        heading: [
          '"Plus Jakarta Sans"',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'sans-serif',
        ],
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      borderRadius: {
        card: '1rem',
        stamp: '0.875rem',
        control: '0.75rem',
        pill: '9999px',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(15 41 66 / 0.05), 0 4px 12px -2px rgb(15 41 66 / 0.06)',
        elevated:
          '0 4px 10px -2px rgb(15 41 66 / 0.08), 0 14px 28px -4px rgb(15 41 66 / 0.14)',
        focus: '0 0 0 3px rgb(37 99 235 / 0.35)',
      },
    },
  },
  plugins: [],
};
