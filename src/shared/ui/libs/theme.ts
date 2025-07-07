'use client';

import '@mui/material/styles';
import { createTheme, type ThemeOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    buttonLarge: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    buttonLarge: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    buttonLarge: true;
  }
}

declare module '@mui/material/Radio' {
  interface RadioPropsSizeOverrides {
    large: true;
  }
}

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    max: true;
  }
}

export const themeObject: ThemeOptions = {
  palette: {
    mode: 'light',
    secondary: {
      main: '#323232',
    },
  },
  typography: {
    buttonLarge: {
      fontSize: '1.25rem',
      fontWeight: 700,
      textTransform: 'uppercase',
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
      max: 1028,
    },
  },
};

export const darkThemeObject: ThemeOptions = {
  ...themeObject,
  palette: {
    mode: 'dark',
  },
};

export const theme = createTheme(themeObject);
export const darkTheme = createTheme(darkThemeObject);
