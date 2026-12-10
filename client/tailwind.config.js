/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#211F1B',
          dark: '#171613',
          light: '#F5F0E8',
        },
        parchment: '#F5F0E8',
        sand: '#EEE8DD',
        ink: '#211F1B',
        muted: '#71695E',
        line: '#E1D9CC',
        accent: '#C9A96E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 35px rgba(33, 31, 27, 0.07)',
        lift: '0 22px 48px rgba(33, 31, 27, 0.12)',
      },
    },
  },
  plugins: [],
};
