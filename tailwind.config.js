/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0b0c10',
          900: '#101218',
          850: '#151823',
          800: '#1a1e2b',
          700: '#252a3a',
          600: '#343b52',
        },
        vio: {
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
        },
        sky: {
          300: '#7dd3fc',
          400: '#38bdf8',
        },
      },
    },
  },
  plugins: [],
};
