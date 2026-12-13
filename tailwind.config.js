/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:'#f0f7ff',100:'#e0efff',200:'#b9dcff',300:'#7cc4ff',400:'#36a6ff',500:'#0c8af0',600:'#016ece',700:'#0156a8',800:'#02478a',900:'#0c3c71',950:'#0a2447'
        },
        ink: { 50:'#f6f7f9',100:'#eceef2',200:'#d5d9e2',300:'#b1b8c9',400:'#8692ad',500:'#68778f',600:'#55606f',700:'#49505d',800:'#3f434e',900:'#393c46',950:'#1a1c22' }
      },
      fontFamily: { sans:['Inter','system-ui','Segoe UI','Roboto','sans-serif'] },
      boxShadow: { soft:'0 4px 24px rgba(0,0,0,0.06)', card:'0 2px 12px rgba(0,0,0,0.07)' },
      borderRadius:{ '4xl':'2rem' }
    },
  },
  plugins: [],
}
