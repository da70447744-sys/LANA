/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* LANA — soft pinks */
        cream: '#fefbfc',
        blush: '#fceef3',
        petal: '#f5d0dc',
        'soft-pink': '#fceef3',
        rose: '#f5d0dc',
        /* LANA — lavender family */
        'lavender-mist': '#ede8f7',
        'lavender-soft': '#d4c4f0',
        lavender: '#b8a3e0',
        'lavender-deep': '#7c5cbf',
        /* Neutrals */
        ink: '#2a2438',
        'ink-muted': '#5b5368',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
}
