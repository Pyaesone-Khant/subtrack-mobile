/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        sans: ['BitcountSingle_Cursive-Light'], // Default sans font
        reg: ['BitcountSingle_Cursive-Regular'],
        med: ['BitcountSingle_Cursive-Medium'],
      }
    },
    colors: require('./constants/colors').COLORS
  },
  plugins: [],
}