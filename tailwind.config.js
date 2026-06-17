/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'factory-bg': '#0f172a', /* Dark slate for dark mode factory theme */
        'factory-card': '#1e293b',
        'factory-accent': '#f59e0b', /* amber accent */
        'factory-light': '#f8fafc',
        'factory-light-card': '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
