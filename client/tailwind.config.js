/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          cream: '#FCFBF7',
          beige: '#F5EFEB',
          brown: '#8C6239',
          dark: '#1C1A17',
          gold: '#D4AF37',
          goldLight: '#E5C49A',
          charcoal: '#2D2D2D',
          muted: '#8A8580'
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      }
    },
  },
  plugins: [],
}
