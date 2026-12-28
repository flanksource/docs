module.exports = {
  // The site is always light, so shared dark: styles must not follow the visitor's system setting.
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{js,jsx,ts,tsx}', '../common/src/**/*.{js,jsx,ts,tsx}', './docs/**/*.{md,mdx}', '../common/snippets/**/*.{md,mdx}'],
  theme: {
    extend: {
      maxWidth: {
        xxs: '18rem'
      }
    },
  },
  plugins: [],
  // The diagrams derive a node's border from its background colour.
  safelist: [{ pattern: /^border-[a-z]+-\d+$/ }],
};
