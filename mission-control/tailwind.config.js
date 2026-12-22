const { addIconSelectors, addDynamicIconSelectors } = require('@iconify/tailwind');

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}', '../common/src/**/*.{js,jsx,ts,tsx}', '../common/snippets/**/*.{md,mdx}',
    './docs/**/*.{md,mdx}', '!./docs/modules/**', '../canary-checker/docs/**/*.{md,mdx}', './blog/**/*.{md,mdx}',
    './node_modules/@flanksource/facet/dist/components/**/*.js',
  ],

  plugins: [
    require('@tailwindcss/typography'),
    require("@tailwindcss/forms"),

  ],
  theme: {
    extend: {
      colors: {
        "cta": "#0053f8",
        ink: {
          950: "#07090E", 925: "#0A0D18", 900: "#0D1119", 850: "#11161F", 800: "#141A26",
          line: "#161C28", 700: "#1C2332", 600: "#2A3346", 500: "#828CA1", 400: "#9AA4B8", 300: "#C3CAD8", 100: "#E6EAF2"
        },
        ide: { DEFAULT: "#7C93FF", soft: "#B7C3FF", line: "#26305A", bg: "#0C1022", deep: "#10173A" },
        agentic: "#F59E5B",
        idp: "#2DD4BF",
        link: "#7FB0FF"
      }
    },
    fontFamily: {
      'sans': ["Open Sans", "sans-serif"],
      'inter': ["Inter", "system-ui", "sans-serif"],
      'fira': ["'Fira Code'", "ui-monospace", "monospace"],
    }
  },
  // The diagrams derive a node's border from its background colour.
  safelist: [{ pattern: /^border-[a-z]+-\d+$/ }],
};
