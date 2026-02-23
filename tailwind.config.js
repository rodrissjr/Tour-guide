/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        card: 'var(--card-bg)',
        'card-foreground': 'var(--card-fg)',
      }
    },
  },
  plugins: [],
}
