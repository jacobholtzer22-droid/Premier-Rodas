import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep teal from the logo, used as the single action colour
        brand: {
          50: '#EEF5F6',
          100: '#D6E8EA',
          200: '#AFD2D6',
          300: '#7DB4BB',
          400: '#4A8F99',
          500: '#2A7480',
          600: '#176774',
          700: '#0F5B66',
          800: '#0B4A53',
          900: '#093A41',
          950: '#0E1A1C',
        },
        // Gold from the lion: stars and one small accent only
        gold: {
          300: '#EDC25A',
          400: '#E3A91B',
          500: '#C98F0B',
        },
        ink: '#0E1A1C',
        paper: '#F6F4EE',
        cream: '#F6F4EE',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1240px',
      },
    },
  },
  plugins: [],
};

export default config;
