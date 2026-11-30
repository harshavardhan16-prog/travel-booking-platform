/**
 * Travulaa Theme Configuration
 * Design system with colors, typography, spacing, and design tokens
 */

export const theme = {
  colors: {
    primary: {
      main: '#0077C5',
      light: '#4A9FD8',
      dark: '#005A96',
      contrast: '#FFFFFF',
    },
    secondary: {
      main: '#2ca01c',
      light: '#5BC74A',
      dark: '#1E7014',
      contrast: '#FFFFFF',
    },
    error: {
      main: '#d52b1e',
      light: '#E05A4F',
      dark: '#A41F15',
    },
    warning: {
      main: '#ff6a00',
      light: '#FF8E3D',
      dark: '#CC5500',
    },
    info: {
      main: '#00C1BF',
      light: '#33D1CF',
      dark: '#009A99',
    },
    success: {
      main: '#2ca01c',
      light: '#5BC74A',
      dark: '#1E7014',
    },

    // Badge colors (from Tripcat style)
    badge: {
      course: '#0077C5',
      specialty: '#00C1BF',
      training: '#7C00F6',
      new: '#c9007a',
      expired: '#d52b1e',
      expiring: '#ff6a00',
    },

    // Neutral colors
    neutral: {
      50: '#FFFFFF',
      100: '#F5F6F8',
      200: '#EBEDEE',
      300: '#D4D7DC',
      400: '#BABEC5',
      500: '#6B6C72',
      600: '#4C555B',
      700: '#393A3D',
      800: '#2C2C2C',
      900: '#000000',
    },

    // Background colors
    background: {
      default: '#FFFFFF',
      paper: '#F5F6F8',
      lightBlue: '#EBF9FF',
      warningLight: '#FFBE6F',
      gradient: {
        primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        success: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      },
    },

    // Text colors
    text: {
      primary: '#393A3D',
      secondary: '#6B6C72',
      disabled: '#BABEC5',
      white: '#FFFFFF',
      hint: '#9E9E9E',
    },

    // Border colors
    border: {
      light: '#EBEDEE',
      main: '#D4D7DC',
      dark: '#BABEC5',
    },
  },

  typography: {
    fontFamily: {
      primary: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      secondary: '"Poppins", sans-serif',
      mono: '"Fira Code", "Courier New", monospace',
    },
    fontSize: {
      xs: '1.2rem', // 12px
      sm: '1.4rem', // 14px
      base: '1.6rem', // 16px
      lg: '1.8rem', // 18px
      xl: '2.0rem', // 20px
      '2xl': '2.4rem', // 24px
      '3xl': '3.0rem', // 30px
      '4xl': '3.6rem', // 36px
      '5xl': '4.8rem', // 48px
      '6xl': '6.0rem', // 60px
    },
    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800,
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
      loose: 2,
    },
  },

  spacing: (factor: number) => `${factor * 0.8}rem`,

  borderRadius: {
    none: '0',
    sm: '0.4rem',
    md: '0.8rem',
    lg: '1.0rem',
    xl: '1.6rem',
    '2xl': '2.0rem',
    full: '9999px',
  },

  shadows: {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  },

  breakpoints: {
    xs: '480px',
    sm: '768px',
    md: '1024px',
    lg: '1224px',
    xl: '1440px',
  },

  transitions: {
    default: 'all 0.3s ease-in-out',
    fast: 'all 0.15s ease-in-out',
    slow: 'all 0.5s ease-in-out',
    bounce: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },

  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },
} as const;

export type Theme = typeof theme;

// Media query helpers
export const media = {
  xs: `@media (min-width: ${theme.breakpoints.xs})`,
  sm: `@media (min-width: ${theme.breakpoints.sm})`,
  md: `@media (min-width: ${theme.breakpoints.md})`,
  lg: `@media (min-width: ${theme.breakpoints.lg})`,
  xl: `@media (min-width: ${theme.breakpoints.xl})`,
};

