/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#fdfbf8',
          100: '#f8f4f0',
          200: '#f0ebe5',
          300: '#e8e2db',
          400: '#ddd2c4',
          500: '#d4c4b0',
          600: '#c2ad94',
          700: '#b39879',
          800: '#9d8566',
          900: '#6b5d4f',
        },
        accent: {
          50: '#faf6fb',
          100: '#f5edf7',
          200: '#e8d8ee',
          300: '#d9bde3',
          400: '#c79cd4',
          500: '#b375c2',
          600: '#9d5aa9',
          700: '#865090',
          800: '#6f4877',
          900: '#4a2e53',
        },
      },
      spacing: {
        '128': '32rem',
      },
      typography: {
        DEFAULT: {
          css: {
            fontFamily: 'Inter, sans-serif',
          },
        },
      },
    },
  },
  plugins: [],
};