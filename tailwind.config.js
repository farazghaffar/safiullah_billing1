/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Clinical blue: desaturated so it reads as print ink, not neon.
        azure: {
          DEFAULT: '#1F5F8E',
          50: '#F2F6FA',
          100: '#E2ECF4',
          200: '#C3D8E8',
          300: '#94B8D3',
          400: '#5F93BA',
          500: '#3774A3',
          600: '#1F5F8E',
          700: '#184C73',
          800: '#143D5C',
          900: '#102F47',
        },
        // Ink navy for text and dark surfaces.
        navy: {
          DEFAULT: '#0E2235',
          50: '#F3F6F8',
          100: '#E6ECF1',
          200: '#CFDAE3',
          300: '#A9BDCB',
          400: '#7F9AAE',
          500: '#56778F',
          600: '#3A5C76',
          700: '#24465F',
          800: '#16324A',
          900: '#0E2235',
          950: '#081622',
        },
        frost: {
          50: '#FAFBFC',
          100: '#F5F7F9',
          200: '#EEF2F5',
          300: '#E2E8EE',
        },
        // Muted clinical green for positive figures.
        mint: {
          DEFAULT: '#35B088',
          light: '#2FA47E',
          50: '#EFF8F4',
          100: '#D8EEE4',
          200: '#B3DDCB',
          500: '#1B8563',
          600: '#156B4F',
        }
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
        'card': '0 1px 2px rgba(14, 34, 53, 0.05)',
        'lift': '0 14px 30px -18px rgba(14, 34, 53, 0.28)',
        'panel': '0 1px 2px rgba(14, 34, 53, 0.05), 0 18px 40px -24px rgba(14, 34, 53, 0.22)',
      },
    },
  },
  plugins: [],
}
