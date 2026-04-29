/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#002045',
          light: '#1a365d',
          dark: '#001530',
          50: '#e8edf5',
          100: '#c5d0e3',
        },
        gold: {
          DEFAULT: '#775a19',
          light: '#B45309',
          medium: '#fed488',
          pale: '#fef3c7',
          50: '#fffbeb',
        },
        surface: '#f8fafc',
        'surface-alt': '#f1f5f9',
        text: '#0f172a',
        'text-muted': '#475569',
        'text-light': '#94a3b8',
        success: '#059669',
        border: '#e2e8f0',
      },
      fontFamily: {
        serif: ['"Noto Serif"', 'Georgia', 'serif'],
        sans: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        ambient: '0 15px 35px -5px rgba(0, 32, 69, 0.06)',
        card: '0 4px 20px rgba(0, 32, 69, 0.08)',
        lg: '0 10px 40px rgba(0, 32, 69, 0.12)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out',
        'count-up': 'countUp 0.4s ease-out',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
