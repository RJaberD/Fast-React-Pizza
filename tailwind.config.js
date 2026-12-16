/** @type {import('tailwindcss').Config} */
// eslint-disable-next-line
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    //TO IN BANEVISI HAMASHO JAYGIZIN MIKONE
    fontFamily: {
      sans: "Roboto Mono, monospace", //HAME FONT HA
    },
    extend: {
      //TO IN BNVISI DAR KENAR OONAAS
      colors: {},
      height: {
        screen: "100dvh",
      },
    },
  },

  plugins: [],
};
