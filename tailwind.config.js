/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        pastel: {
          1: '#D2EBD4', // Verde pastel
          2: '#FCD7D7', // Pêssego pastel
          3: '#D4EDF9', // Azul pastel
          4: '#E4DBF5', // Lilás pastel
          5: '#FCEEB5', // Amarelo pastel
        },
        ink: '#1F1F1D',
        graphite: '#2A2A2D',
        ice: '#E6EBEF',
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0284c7',
          600: '#0369a1',
          700: '#075985',
          800: '#0c4a6e',
          900: '#082f49',
        }
      }
    },
  },
  plugins: [],
}
