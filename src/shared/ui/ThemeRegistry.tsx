import type { Theme } from '@mui/material/styles';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import type * as React from 'react';
import ThemeProvider from '@/shared/ui/Theme/Provider';
export interface ThemeRegistryProps {
  children: React.ReactNode;
  theme: Theme;
  darkTheme?: Theme;
}

/**
 * MUI公式のThemeRegistryコンポーネントを使用して、アプリケーション全体でテーマを適用します。
 * @link https://mui.com/material-ui/integrations/nextjs/
 */
export default function ThemeRegistry({ children, theme, darkTheme }: ThemeRegistryProps) {
  return (
    <AppRouterCacheProvider options={{ key: 'mui' }}>
      <ThemeProvider theme={theme} darkTheme={darkTheme}>
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
