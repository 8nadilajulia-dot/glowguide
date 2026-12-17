/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastelPink: '#F8DCE8',
        pastelPinkLight: '#FDF2F7',
        beige: '#F5EBDD',
        beigeLight: '#FAF5EE',
        cocoa: '#4A353D',
        cocoaMuted: '#7A626B',
        dustyRose: '#D98CA8',
        dustyRoseDark: '#C2718F',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(74, 53, 61, 0.08)',
        card: '0 4px 20px -4px rgba(217, 140, 168, 0.16)',
      },
    },
  },
  plugins: [],
}
