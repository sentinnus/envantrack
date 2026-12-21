/** @type {import('tailwindcss').Config} */
const monochrome = {
  50: '#fafafa',
  100: '#f4f4f5',
  200: '#e4e4e7',
  300: '#d4d4d8',
  400: '#a1a1aa',
  500: '#71717a',
  600: '#52525b',
  700: '#3f3f46',
  800: '#27272a',
  900: '#18181b',
  950: '#09090b'
};

const monochromeAliases = Object.fromEntries(
  ['amber', 'blue', 'emerald', 'green', 'navy', 'red', 'rose', 'slate', 'teal']
    .map((color) => [color, monochrome])
);

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ...monochromeAliases
      },
      boxShadow: {
        card: '0 1px 3px rgba(24, 24, 27, 0.08), 0 1px 2px rgba(24, 24, 27, 0.05)',
        modal: '0 24px 80px -12px rgba(9, 9, 11, 0.4)'
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  },
  plugins: []
};
