/** @type {import('tailwindcss').Config} */
export default {
  // Mengaktifkan fitur dark mode berbasis class
  darkMode: 'class', 
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Memastikan Montserrat menjadi font default aplikasi
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}