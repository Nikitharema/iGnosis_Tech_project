import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f6ff',
          100: '#e6eaff',
          200: '#c3ccff',
          300: '#9faeff',
          400: '#7a90ff',
          500: '#5672ff',
          600: '#435ad6',
          700: '#3444ad',
          800: '#242f84',
          900: '#151b5c',
        },
      },
      boxShadow: {
        card: '0 10px 25px -15px rgba(15,23,42,0.3)',
      },
    },
  },
  plugins: [],
} satisfies Config

