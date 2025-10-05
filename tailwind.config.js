module.exports = {
  theme: {
    extend: {
      textStroke: {
        sm: "1px black",
        md: "2px black",
        lg: "3px black",
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        ".text-stroke-sm": { "-webkit-text-stroke": "1px black" },
        ".text-stroke-md": { "-webkit-text-stroke": "2px black" },
        ".text-stroke-lg": { "-webkit-text-stroke": "3px black" },
      });
    },
  ],
};
