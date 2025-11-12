/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'reboo8-blue': '#1E88E5',
        'reboo8-dark-blue': '#0D47A1',
        'reboo8-light-blue': '#42A5F5',
      },
    },
  },
  plugins: [],
}
