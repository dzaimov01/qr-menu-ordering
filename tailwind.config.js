/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fbf6ee',
        surface: '#ffffff',
        line: '#ece3d4',
        ink: '#241c14',
        stone: '#6f6354',
        faint: '#a89a87',
        tomato: '#e8513a',
        tomatodark: '#cc3f2b',
        leaf: '#3f9d52',
      },
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
