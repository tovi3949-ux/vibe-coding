/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // התאמת צבעים אישית לפי העיצוב הנדרש
        vibe: {
          orange: "#EA8B00", // הכתום של כפתור ה-Action
          blue: "#0066A2",   // הכחול של המסגרות והטקסט
          gold: "#A16207",   // הזהב של הכותרות
          cream: "#FFFDF5",  // רקע הפאנל המרכזי
          bg: "#FFFCF8"      // רקע האתר הכללי
        }
      },
      borderRadius: {
        '3xl': '2rem',
        '4xl': '2.5rem',
      }
    },
  },
  plugins: [],
}