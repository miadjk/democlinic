import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1F5C46', hover: '#174836' },
        mint: '#E8F3EE',
        sage: '#CFE5DA',
        background: '#FAFAF7',
        surface: '#FFFFFF',
        ink: '#1C2522',
        muted: '#5E6B66',
        danger: '#B3261E',
        tint: { blue: '#EAF1F6', green: '#EDF4EA', warm: '#F7F2EA' },
      },
      fontFamily: {
        heading: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        hand: ['var(--font-caveat)', 'cursive'],
      },
      borderRadius: { card: '20px', panel: '28px' },
      boxShadow: {
        soft: '0 8px 28px -12px rgba(31, 92, 70, 0.16)',
        lift: '0 18px 40px -16px rgba(31, 92, 70, 0.26)',
      },
    },
  },
  plugins: [],
};

export default config;
