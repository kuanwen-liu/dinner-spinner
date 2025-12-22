/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vibrant, playful palette for the dinner spinner
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        secondary: {
          500: '#f59e0b',
          600: '#d97706',
        },
        success: {
          500: '#10b981',
        },
        info: {
          500: '#3b82f6',
        },
        purple: {
          500: '#8b5cf6',
        },
      },
      animation: {
        'spin-wheel': 'spin 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)',
      },
    },
  },
  plugins: [],
}
