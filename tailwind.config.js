/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A2342',
          light: '#1a3a5f',
          dark: '#051729',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#e0c563',
          dark: '#b89530',
        },
        neutral: {
          50: '#F8F9FA',
          100: '#E9ECEF',
          400: '#6C757D',
          900: '#212529',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
