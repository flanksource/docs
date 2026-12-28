const { addIconSelectors, addDynamicIconSelectors } = require('@iconify/tailwind');

const token = name => `rgb(var(--${name}) / <alpha-value>)`;
const shades = (name, keys) => Object.fromEntries(keys.map(key => [key, token(`${name}-${key}`)]));

module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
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
        // Light and dark values are in common/src/css/custom.css.
        ink: shades('ink', [50, 100, 300, 400, 500, 600, 700, 'line', 800, 850, 900, 925, 950]),
        ide: { DEFAULT: token('ide'), ...shades('ide', ['soft', 'line', 'bg', 'deep']) },
        ok: { DEFAULT: token('ok'), ...shades('ok', ['strong', 'line', 'bg']) },
        bad: { DEFAULT: token('bad'), ...shades('bad', ['strong', 'line', 'bg']) },
        wait: token('wait'),
        agentic: token('agentic'),
        idp: token('idp'),
        link: token('link')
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
