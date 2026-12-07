import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Very wide desktops: card grids go to six in a row.
      screens: {
        '3xl': '1800px',
      },
      // EHCS palette: evergreen ink, jade primary, saffron accent on warm ivory.
      // The colour keys keep their original names (navy / azure / mint / frost)
      // so every component follows the palette from this one file.
      colors: {
        // Primary: jade green.
        azure: {
          DEFAULT: '#17705F',
          50: '#EEF7F4',
          100: '#D9EEE8',
          200: '#B5DDD2',
          300: '#84C5B5',
          400: '#51A894',
          500: '#2C8C78',
          600: '#17705F',
          700: '#125A4D',
          800: '#0F483E',
          900: '#0C3A33',
        },
        // Ink and dark surfaces: deep evergreen.
        navy: {
          DEFAULT: '#0B2A28',
          50: '#F1F5F3',
          100: '#E2EBE8',
          200: '#C9D9D5',
          300: '#A3BDB7',
          400: '#789C95',
          500: '#557E77',
          600: '#3B635D',
          700: '#274B46',
          800: '#163733',
          900: '#0B2A28',
          950: '#061B1A',
        },
        // Accent: saffron, used sparingly for calls to action and key figures.
        sun: {
          50: '#FDF7E9',
          100: '#FAEBC8',
          200: '#F5D892',
          300: '#F0C566',
          400: '#E9B144',
          500: '#DB9A25',
          600: '#B87A14',
          700: '#935E12',
        },
        // Warm ivory neutrals for page, trays and hairlines.
        frost: {
          50: '#FDFBF7',
          100: '#F7F3EB',
          200: '#F0EADD',
          300: '#E4DCCB',
        },
        // Positive figures.
        mint: {
          DEFAULT: '#6AD3B3',
          light: '#4DBB9A',
          50: '#EEF7F4',
          100: '#D9EEE8',
          200: '#B5DDD2',
          500: '#17705F',
          600: '#125A4D',
        },
        // Warm greys so body text sits naturally on ivory.
        slate: colors.stone,
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif'
        ],
        display: [
          '"Source Serif 4"',
          'Georgia',
          '"Times New Roman"',
          'serif'
        ],
      },
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.3rem' }],
      },
      borderRadius: {
        '2xl': '0.875rem',
        '3xl': '1.125rem',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(11, 42, 40, 0.05)',
        'lift': '0 14px 30px -18px rgba(11, 42, 40, 0.30)',
        'panel': '0 1px 2px rgba(11, 42, 40, 0.05), 0 18px 40px -24px rgba(11, 42, 40, 0.24)',
      },
    },
  },
  plugins: [],
}
