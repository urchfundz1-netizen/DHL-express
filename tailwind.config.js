/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './public/**/*.html',
    './public/**/*.js',
    './src/**/*.{html,js}',
  ],
  theme: {
    extend: {
      colors: {
        // Express Delivery brand palette. Amber + deep red: an original
        // identity, deliberately not the yellow/red of any existing carrier.
        brand: {
          yellow: '#F5A800',
          'yellow-600': '#D18E00',
          'yellow-700': '#A96F00',
          red: '#C1121F',
          'red-600': '#9E0E19',
          'red-700': '#7C0A13',
        },
        ink: {
          DEFAULT: '#121417',
          800: '#1B1F24',
          700: '#2A2F36',
          600: '#3A4048',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,.06), 0 8px 24px rgba(16,24,40,.08)',
        'card-lg': '0 12px 40px rgba(16,24,40,.16)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(193,18,31,.45)' },
          '70%': { boxShadow: '0 0 0 12px rgba(193,18,31,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(193,18,31,0)' },
        },
        'truck-drive': {
          '0%': { left: '0%' },
          '50%': { left: 'calc(100% - 24px)' },
          '100%': { left: '0%' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up .5s ease-out both',
        'fade-in': 'fade-in .5s ease-out both',
        'pulse-ring': 'pulse-ring 1.6s ease-out infinite',
        'truck-drive': 'truck-drive 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
