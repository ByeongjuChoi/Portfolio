/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // 또는 'media'
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f0f0f',
        surface: '#1a1a1a',
        accent: '#6366f1', // indigo-500
      },
    },
  },
  plugins: [],
}

