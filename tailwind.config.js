/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        migra: {
          primary: '#0B2840', // Deep Peruvian navy
          secondary: '#C8102E', // National crimson red
          accent: '#D4AF37', // Gold / Sun tone
          surface: '#F4F7FB',
          card: '#FFFFFF',
          darkBg: '#091524',
          darkCard: '#112236',
          darkBorder: '#1F3550',
          success: '#10B981',
          warning: '#F59E0B',
          info: '#3B82F6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
