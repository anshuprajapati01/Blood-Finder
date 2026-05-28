/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-red': '#EF4444',
        'soft-white': '#FDFDFD',
        'light-gray': '#F3F4F6',
        'dark-text': '#111827',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        move: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        wave: {
          '0%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        move: 'move 30s ease-in-out infinite',
        wave: 'wave 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}