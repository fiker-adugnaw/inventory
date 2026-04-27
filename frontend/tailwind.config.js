/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00FFFF',
        'electric-purple': '#8A2BE2',
        'space-black': '#0A0A0A',
        'silver-gray': '#C0C0C0',
        'neon-red': '#FF0033',
        'ethiopia': {
          'green': '#2E8B57',
          'yellow': '#FFD700',
          'gold': '#FFC107',
          'red': '#DC143C',
          'dark-green': '#3CA06C',
          'dark-red': '#FF3355'
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(0, 255, 255, 0.3)',
        'electric-purple': '0 0 15px rgba(138, 43, 226, 0.3)',
      }
    },
  },
  plugins: [],
}
