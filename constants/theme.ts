export const colors = {
  primary: '#abd600', // Electric Lime
  primaryDark: '#c3f400',
  primaryDim: '#abd600', // primary-fixed-dim
  onPrimary: '#283500',
  secondary: '#00dbe9', // Cyan
  secondaryDark: '#7df4ff',
  onSecondary: '#00363a',
  background: '#0A0A0A', // Deep charcoal
  surface: '#1A1A1A', // Level 1 Card
  surfaceHighlight: '#2C2C2E', // Level 2, Borders
  text: '#e3e2e7', // on-surface
  textMuted: '#c4c9ac', // on-surface-variant
  error: '#ffb4ab',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
  gutter: 16,
  marginMobile: 20,
};

export const borderRadius = {
  sm: 2,
  md: 4, // 0.25rem
  lg: 8, // 0.5rem
  xl: 12,
  full: 9999,
};

export const shadows = {
  level1: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  level2: {
    shadowColor: colors.primary, // glowing effect
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
};

export const theme = {
  colors,
  spacing,
  borderRadius,
  shadows,
};

// Required by default Expo components and hooks
export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: colors.primary,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: colors.primary,
  },
  dark: {
    text: colors.text,
    background: colors.background,
    tint: colors.primary,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: colors.primary,
  },
};

export const Fonts = {
  regular: 'Inter-Regular',
  bold: 'Inter-Bold',
  rounded: 'Lexend-Bold',
  extraBold: 'Lexend-ExtraBold',
  mono: 'SpaceGrotesk-Bold',
  semiBold: 'SpaceGrotesk-SemiBold',
};
