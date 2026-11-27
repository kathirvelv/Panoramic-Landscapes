/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        estate: {
          950: '#090B0E',
          900: '#0E1318',
          850: '#141A22',
          800: '#1A222D',
          700: '#25303E',
          600: '#344357',
          500: '#4D5F77',
          400: '#6C809B',
          300: '#9FB0C5',
          200: '#CBD6E2',
          100: '#E7EDF3',
          50: '#F5F7FA',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FAF5EA',
          200: '#F3E5C8',
          300: '#EBD1A0',
          400: '#DFB76C',
          500: '#C99A3E',
          600: '#B0802E',
          700: '#8E6322',
          800: '#6C481A',
          900: '#4C3012',
        },
        stone: {
          slate: '#2C3539',
          bluestone: '#3A4B56',
          limestone: '#D8D4CC',
          granite: '#1F2421',
        }
      },
      fontFamily: {
        serif: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at 50% 0%, var(--tw-gradient-stops))',
        'subtle-grid': 'radial-gradient(rgba(201, 154, 62, 0.15) 1px, transparent 1px)',
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(201, 154, 62, 0.35)',
        'luxury-card': '0 20px 40px -15px rgba(0, 0, 0, 0.5), 0 0 1px 1px rgba(255, 255, 255, 0.05)',
      }
    },
  },
  plugins: [],
}
