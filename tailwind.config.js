/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      colors: {
        'electric': {
          50: '#eff8ff',
          100: '#dbeefe',
          200: '#bfe3fd',
          300: '#93d1fc',
          400: '#60b7f8',
          500: '#3b9af3',
          600: '#257be8',
          700: '#1d62d5',
          800: '#1e50ac',
          900: '#1e4588',
        },
        'midnight': {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c8d8ff',
          300: '#a5bcff',
          400: '#7f96ff',
          500: '#5b6ef8',
          600: '#4450ec',
          700: '#3840d2',
          800: '#3035aa',
          900: '#2c3087',
          950: '#0a0e1a',
        },
        'abyss': '#050810',
        'surface': '#0d1117',
        'surface2': '#161b27',
        'surface3': '#1e2535',
        'glow': '#3b9af3',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(59,154,243,0.15) 0%, rgba(5,8,16,0) 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(30,37,53,0.8) 0%, rgba(13,17,23,0.9) 100%)',
        'glow-gradient': 'radial-gradient(circle at center, rgba(59,154,243,0.3) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(59,154,243,0.3)',
        'glow-lg': '0 0 40px rgba(59,154,243,0.4)',
        'glow-xl': '0 0 60px rgba(59,154,243,0.5)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(59,154,243,0.2)',
      },
    },
  },
  plugins: [],
}
