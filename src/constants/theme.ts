/**
 * Design tokens. Replace with the project's brand, and use them through
 * useTheme() rather than hard-coded colors.
 */
export const Colors = {
  light: {
    background: '#f9f6f0',
    surface: '#ffffff',
    text: '#2c2c2c',
    textSecondary: '#5f5f5f',
    line: '#e4dfd6',
    accent: '#6a9756',
    onAccent: '#ffffff',
    danger: '#b3262f',
  },
  dark: {
    background: '#141714',
    surface: '#1e221e',
    text: '#f3f1ec',
    textSecondary: '#b5b2ab',
    line: '#2f352f',
    accent: '#8fbf79',
    onAccent: '#141714',
    danger: '#ff7a80',
  },
} as const;

export type ThemeColors = { [K in keyof typeof Colors.light]: string };

export const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const Radius = { md: 12, lg: 16 } as const;
