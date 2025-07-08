'use client';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider as MUIThemeProvider, type Theme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect, useMemo, useState } from 'react';
import GlobalStyles from '@/shared/ui/Theme/GlobalStyles';

export interface ThemeProviderProps {
  children: React.ReactNode;
  theme: Theme;
  darkTheme?: Theme;
}

export default function ThemeProvider({ children, theme, darkTheme }: ThemeProviderProps) {
  const [mounted, setMounted] = useState(false);
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)', {
    noSsr: true,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const appliedTheme = useMemo(
    () => (mounted && darkTheme && prefersDarkMode ? darkTheme : theme),
    [mounted, darkTheme, prefersDarkMode, theme]
  );

  return (
    <MUIThemeProvider theme={appliedTheme}>
      <CssBaseline />
      <GlobalStyles />
      {children}
    </MUIThemeProvider>
  );
}
