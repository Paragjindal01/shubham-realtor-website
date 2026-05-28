/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020818',
          900: '#040f2a',
          800: '#071538',
          700: '#0a1d4f',
          600: '#0e2566',
        },
        gold: {
          300: '#f5d99a',
          400: '#f0c94e',
          500: '#e6b800',
          600: '#c99a00',
          700: '#a37c00',
        },
        accent: {
          blue: '#2563eb',
          'blue-light': '#3b82f6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #020818 0%, #040f2a 50%, #071538 100%)',
        'gold-gradient': 'linear-gradient(135deg, #e6b800 0%, #f0c94e 50%, #c99a00 100%)',
        'card-gradient': 'linear-gradient(145deg, rgba(14,37,102,0.3) 0%, rgba(4,15,42,0.8) 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'gold': '0 0 20px rgba(230, 184, 0, 0.3)',
        'gold-lg': '0 0 40px rgba(230, 184, 0, 0.4)',
        'card': '0 4px 24px rgba(2, 8, 24, 0.6)',
        'nav': '0 2px 20px rgba(2, 8, 24, 0.8)',
      },
    },
  },
  plugins: [],
}
