const { addIconSelectors, addDynamicIconSelectors } = require('@iconify/tailwind');

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./docs/**.{md,mdx}", "../common/src/**/*.{js,jsx,ts,tsx}", "./node_modules/@flanksource/facet/dist/components/**/*.js"],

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
          line: "#161C28", 700: "#1C2332", 600: "#2A3346", 500: "#6B7488", 400: "#9AA4B8", 300: "#C3CAD8", 100: "#E6EAF2"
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
  }, safelist: [
    {
      pattern: /p/
    },
    {
      pattern: /space/,
    },
    {
      pattern: /border-gray/,
    },
    {
      pattern: /border-blue/,
    },
    {
      pattern: /border-zinc/,
    },
    {
      pattern: /to/,
    },
    {
      pattern: /via/,
    },
    {
      pattern: /from/,
    },
    {
      pattern: /bg-gradient/,
    },
    // Specific gradient classes
    'bg-gradient-to-r',
    'bg-gradient-to-l',
    'bg-gradient-to-t',
    'bg-gradient-to-b',
    'bg-gradient-to-tr',
    'bg-gradient-to-tl',
    'bg-gradient-to-br',
    'bg-gradient-to-bl',
    // Blue gradient colors
    'from-blue-600',
    'via-blue-700',
    'to-blue-800',
    'from-blue-500',
    'via-blue-600',
    'to-blue-700',
    'from-sky-500',
    'to-indigo-500',
    'from-blue-500/10',
    'to-blue-900/20',
    {
      pattern: /bg-sky/,
    },
    {
      pattern: /bg-indigo/,
    },
    {
      pattern: /bg-zinc/,
    },
    {
      pattern: /bg-gray/,
    },
    {
      pattern: /bg-blue/,
    },
    {
      pattern: /bg-red/,
    },
    {
      pattern: /text-gray/,
    },
    {
      pattern: /text-green/,
    },
    {
      pattern: /text-red/,
    },

    {
      pattern: /text-zinc/,
    },
  ],
};
