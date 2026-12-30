/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", sans-serif',
        jakarta: '"Plus Jakarta Sans Variable", "Plus Jakarta Sans", sans-serif',
        humane: 'Humane, sans-serif',
        nohemi: 'Nohemi, sans-serif'
      },
      colors: {
        'best-red': '#C81E17',
        'best-red-dark': '#A71711',
        'best-ink': '#0D0D0D',
        'best-surface': '#F6F6F6'
      }
    }
  },
  plugins: []
}
