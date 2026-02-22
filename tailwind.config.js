/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        accent: '#00e5ff',
      },
      boxShadow: {
        glow: '0 0 25px rgba(0,229,255,0.4)',
      }
    },
  },
  plugins: [],
}