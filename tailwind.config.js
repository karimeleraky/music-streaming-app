const { theme } = require('./src/utils/theme');

module.exports = {
  content: ['./App.js', './src/**/*.{js,jsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: theme.background,
        surface: theme.surface,
        line: theme.border,
        ink: theme.text,
        'ink-secondary': theme.textSecondary,
        'ink-muted': theme.textMuted,
        accent: theme.accent,
        'accent-soft': theme.accentSoft,
        'accent-light': theme.tabActive,
        'on-accent': theme.onAccent,
        danger: theme.danger,
      },
    },
  },
  plugins: [],
};
