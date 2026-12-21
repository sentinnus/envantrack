/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        zinc: {
          50: '#f6f8f7',
          100: '#ebf0ee',
          200: '#d9e3df',
          300: '#c1d0cb',
          400: '#8fa39c',
          500: '#687d77',
          600: '#4c625c',
          700: '#354a45',
          800: '#243a38',
          900: '#192f33',
          950: '#10262e'
        },
        navy: {
          50: '#f0f4fa',
          100: '#dce5f2',
          200: '#b9cbe2',
          300: '#8aa8cc',
          400: '#5e7fa9',
          500: '#3f5f8a',
          600: '#2b4468',
          700: '#1e3552',
          800: '#152544',
          900: '#0f2442',
          950: '#07152b'
        }
      },
      boxShadow: {
        card: '0 1px 3px rgba(15, 36, 66, 0.08), 0 1px 2px rgba(15, 36, 66, 0.05)',
        modal: '0 24px 80px -12px rgba(7, 21, 43, 0.45)'
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  },
  plugins: []
};
