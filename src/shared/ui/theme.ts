'use client';

import '@mui/material/styles';
import { buttonBaseClasses, paginationItemClasses, svgIconClasses, tableCellClasses } from '@mui/material';
import { linkClasses } from '@mui/material/Link';
import { alpha, createTheme, type ThemeOptions } from '@mui/material/styles';
import { typographyClasses } from '@mui/material/Typography';
import {
  amber,
  blue,
  blueGrey,
  brown,
  common,
  cyan,
  deepOrange,
  deepPurple,
  green,
  grey,
  indigo,
  lightBlue,
  lightGreen,
  lime,
  orange,
  pink,
  primaryBlue,
  purple,
  red,
  secondaryBlueGray,
  teal,
  yellow,
} from './colors';

declare module '@mui/material/styles' {
  interface TypeText {
    unfilled: string;
  }
  interface Palette {
    amber: typeof amber;
    blue: typeof blue;
    blueGrey: typeof blueGrey;
    brown: typeof brown;
    cyan: typeof cyan;
    deepOrange: typeof deepOrange;
    deepPurple: typeof deepPurple;
    green: typeof green;
    indigo: typeof indigo;
    lightBlue: typeof lightBlue;
    lightGreen: typeof lightGreen;
    lime: typeof lime;
    orange: typeof orange;
    pink: typeof pink;
    purple: typeof purple;
    red: typeof red;
    teal: typeof teal;
    yellow: typeof yellow;
    primaryBlue: typeof primaryBlue;
    secondaryBlueGray: typeof secondaryBlueGray;
    secondary_state: {
      outlinedBorder: string;
    };
    border: {
      enabled: string;
      hover: string;
    };
  }
  interface PaletteOptions {
    amber?: typeof amber;
    blue?: typeof blue;
    blueGrey?: typeof blueGrey;
    brown?: typeof brown;
    cyan?: typeof cyan;
    deepOrange?: typeof deepOrange;
    deepPurple?: typeof deepPurple;
    green?: typeof green;
    indigo?: typeof indigo;
    lightBlue?: typeof lightBlue;
    lightGreen?: typeof lightGreen;
    lime?: typeof lime;
    orange?: typeof orange;
    pink?: typeof pink;
    purple?: typeof purple;
    red?: typeof red;
    teal?: typeof teal;
    yellow?: typeof yellow;
    primaryBlue?: typeof primaryBlue;
    secondaryBlueGray?: typeof secondaryBlueGray;
    secondary_state?: {
      outlinedBorder?: string;
    };
    border?: {
      enabled: string;
      hover: string;
    };
  }
  interface TypographyVariants {
    body_sm_regular: React.CSSProperties;
    body_sm_bold: React.CSSProperties;
    body_md_regular: React.CSSProperties;
    body_md_bold: React.CSSProperties;
    title_sm_regular: React.CSSProperties;
    title_sm_bold: React.CSSProperties;
    title_m_regular: React.CSSProperties;
    title_m_bold: React.CSSProperties;
    title_l_regular: React.CSSProperties;
    title_l_bold: React.CSSProperties;
    caption: React.CSSProperties;
    input_label: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    body_sm_regular: React.CSSProperties;
    body_sm_bold: React.CSSProperties;
    body_md_regular: React.CSSProperties;
    body_md_bold: React.CSSProperties;
    title_sm_regular: React.CSSProperties;
    title_sm_bold: React.CSSProperties;
    title_m_regular: React.CSSProperties;
    title_m_bold: React.CSSProperties;
    title_l_regular: React.CSSProperties;
    title_l_bold: React.CSSProperties;
    caption: React.CSSProperties;
    input_label: React.CSSProperties;
  }
  interface BreakpointOverrides {
    max: true;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    body_sm_regular: true;
    body_sm_bold: true;
    body_md_regular: true;
    body_md_bold: true;
    title_sm_regular: true;
    title_sm_bold: true;
    title_m_regular: true;
    title_m_bold: true;
    title_l_regular: true;
    title_l_bold: true;
    caption: true;
    input_label: true;
  }
}

declare module '@mui/material/Radio' {
  interface RadioPropsSizeOverrides {
    large: true;
  }
}

const action = '#272A30';

export const themeObject: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: primaryBlue[700],
      light: primaryBlue[400],
      dark: primaryBlue[900],
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: secondaryBlueGray[700],
      light: secondaryBlueGray[800],
      dark: secondaryBlueGray[900],
      contrastText: '#FFFFFF',
    },
    secondary_state: {
      outlinedBorder: alpha('#373C45', 0.5),
    },
    text: {
      unfilled: 'rgba(0, 0, 0, 0.5)',
    },
    action: {
      active: alpha(action, 0.4),
      hover: alpha(action, 0.04),
      selected: alpha(action, 0.08),
      focus: alpha(action, 0.12),
      disabled: alpha(action, 0.38),
      disabledBackground: alpha(action, 0.08),
    },
    border: {
      enabled: alpha('#000', 0.23),
      hover: '#000000',
    },
    amber,
    blue,
    blueGrey,
    brown,
    common,
    cyan,
    deepOrange,
    deepPurple,
    green,
    grey,
    indigo,
    lightBlue,
    lightGreen,
    lime,
    orange,
    pink,
    primaryBlue,
    purple,
    red,
    secondaryBlueGray,
    teal,
    yellow,
  },
  shape: {
    borderRadius: 6,
  },
  typography: {
    fontFamily: 'var(--font-noto-sans-jp)',
    h4: {
      fontSize: '2.125rem',
      fontWeight: 400,
      lineHeight: '1.24',
      letterSpacing: '0.25px',
    },
    body_sm_regular: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: '1.43',
      letterSpacing: '0.17px',
    },
    body_sm_bold: {
      fontSize: '0.875rem',
      fontWeight: 700,
      lineHeight: '1.43',
      letterSpacing: '0.17px',
    },
    body_md_regular: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: '1.5',
      letterSpacing: '0.15px',
    },
    body_md_bold: {
      fontSize: '1rem',
      fontWeight: 700,
      lineHeight: '1.5',
      letterSpacing: '0.15px',
    },
    title_sm_regular: {
      fontSize: '1.125rem',
      fontWeight: 400,
      lineHeight: '1.75',
      letterSpacing: '0.15px',
    },
    title_sm_bold: {
      fontSize: '1.125rem',
      fontWeight: 700,
      lineHeight: '1.75',
      letterSpacing: '0.15px',
    },
    title_m_regular: {
      fontSize: '1.25rem',
      fontWeight: 400,
      lineHeight: '1.57',
      letterSpacing: '0.1px',
    },
    title_m_bold: {
      fontSize: '1.25rem',
      fontWeight: 700,
      lineHeight: '1.57',
      letterSpacing: '0.1px',
    },
    title_l_regular: {
      fontSize: '1.5rem',
      fontWeight: 400,
      lineHeight: '1.6',
      letterSpacing: '0.15px',
    },
    title_l_bold: {
      fontSize: '1.5rem',
      fontWeight: 700,
      lineHeight: '1.6',
      letterSpacing: '0.15px',
    },
    caption: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: '1.66',
      letterSpacing: '0.04px',
    },
    input_label: {
      fontSize: '10px',
      fontWeight: 500,
      lineHeight: '14px',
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
  components: {
    MuiIcon: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[400] : '#FFFFFF',
        }),
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ theme }) => ({
          boxShadow: theme.shadows[6],
        }),
      },
    },
    MuiButton: {
      styleOverrides: {
        root: ({ _theme, _ownerState }) => ({
          boxShadow: 'none',
        }),
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[400] : theme.palette.grey[600],
        }),
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: ({ theme }) => ({
          backgroundColor: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[50] : '#2a2a2a',
          color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[600] : '#FFFFFF',
          fontWeight: 400,
          fontSize: '0.75rem',
        }),
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: ({ theme }) => ({
          [`& .${tableCellClasses.head}`]: {
            backgroundColor: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[200] : '#FFFFFF',
            color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[600] : '#FFFFFF',
            fontWeight: 400,
            fontSize: '0.75rem',
          },
        }),
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.mode === 'light' ? '#212121' : '#FFFFFF',
        }),
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: ({ theme }) => ({
          backgroundColor: theme.palette.mode === 'light' ? alpha('#323232', 0.9) : alpha('#616161', 0.9),
        }),
        arrow: ({ theme }) => ({
          color: theme.palette.mode === 'light' ? alpha('#323232', 0.9) : alpha('#616161', 0.9),
        }),
      },
    },
    MuiBreadcrumbs: {
      styleOverrides: {
        root: ({ theme }) => ({
          [`& .${typographyClasses.root}`]: {
            color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[700] : '#FFFFFF',
          },
          [`& .${linkClasses.root}`]: {
            color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[500] : '#FFFFFF',
          },
          [`& .${buttonBaseClasses.root} .${svgIconClasses.root}`]: {
            fill: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[500] : '#FFFFFF',
          },
        }),
        separator: ({ theme }) => ({
          color: theme.palette.mode === 'light' ? theme.palette.secondaryBlueGray[500] : '#FFFFFF',
        }),
      },
    },
    MuiPagination: {
      styleOverrides: {
        root: ({ theme, ownerState }) => ({
          ...(ownerState.color === 'secondary' &&
            ownerState.shape === 'rounded' && {
              [`& .${paginationItemClasses.root}`]: {
                color: theme.palette.text.primary,
                // backgroundColor: theme.palette.secondaryBlueGray[200],
              },
              [`& .${paginationItemClasses.root}.${paginationItemClasses.selected}`]: {
                backgroundColor: `${theme.palette.secondaryBlueGray[200]}`,
                color: theme.palette.text.primary,
                '&:hover': {
                  backgroundColor: `${theme.palette.secondaryBlueGray[300]}`,
                },
              },
            }),
        }),
      },
    },
  },
};

export const darkThemeObject: ThemeOptions = {
  ...themeObject,
  palette: {
    mode: 'dark',
    primary: {
      main: primaryBlue[200],
      light: primaryBlue[400],
      dark: primaryBlue[50],
      contrastText: 'rgba(255, 255, 255, 0.87)',
    },
    secondary: {
      main: secondaryBlueGray[200],
      light: secondaryBlueGray[400],
      dark: secondaryBlueGray[50],
      contrastText: 'rgba(255, 255, 255, 0.87)',
    },
    border: {
      enabled: alpha('#FFFFFF', 0.23),
      hover: '#FFFFFF',
    },
    error: {
      main: red[500],
      light: red[700],
      dark: red[300],
    },
    warning: {
      main: orange[400],
      light: orange[700],
      dark: orange[300],
    },
    info: {
      main: lightBlue[400],
      light: lightBlue[700],
      dark: lightBlue[300],
    },
    success: {
      main: green[400],
      light: green[700],
      dark: green[300],
    },
  },
};

export const theme = createTheme(themeObject);
export const darkTheme = createTheme(darkThemeObject);
