/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F472B6',
          400: '#E11D48',
          500: '#7C3AED',
          600: '#6D28D9',
          700: '#4C1D95',
          800: '#3B0764',
          900: '#1E1B4B',
          dark: '#0B091A',
        },
        wie: {
          purple: '#4C1D95',
          deep: '#2E1065',
          violet: '#6D28D9',
          rose: '#E11D48',
          pink: '#F43F5E',
          softpink: '#FFF1F2',
          blush: '#FCE7F3',
          gold: '#F59E0B',
          lightgold: '#FEF3C7',
          dark: '#0F172A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px -5px rgba(225, 29, 72, 0.3)',
        'glow-purple': '0 0 30px -5px rgba(109, 40, 217, 0.3)',
        'soft': '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
