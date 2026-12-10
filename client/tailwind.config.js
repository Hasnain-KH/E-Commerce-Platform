/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#302920',
          dark: '#211d18',
          light: '#eee8de',
        },
        parchment: '#f8f5ef',
        sand: '#f3eee6',
        ink: '#29251f',
        muted: '#71695e',
        line: '#e4ddd2',
        accent: '#9a7b53',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 35px rgba(45, 37, 28, 0.07)',
        lift: '0 22px 48px rgba(45, 37, 28, 0.14)',
      },
    },
  },
  plugins: [],
};
