/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        usc: {
          cardinal: "#990000",
          gold: "#FFCC00"
        }
      }
    },
  },
  plugins: [],
}
