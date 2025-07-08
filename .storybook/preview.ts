import '@fontsource/material-icons';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { withThemeFromJSXProvider } from '@storybook/addon-themes';
import type { Preview } from '@storybook/nextjs-vite';
import '../src/app/globals.css';
import { darkTheme, theme } from '../src/shared/ui/libs/theme';
import ThemeProvider from '../src/shared/ui/Theme/Provider';

const preview: Preview = {
  decorators: [
    withThemeFromJSXProvider({
      themes: {
        light: theme,
        dark: darkTheme,
      },
      defaultTheme: 'light',
      Provider: ThemeProvider,
    }),
  ],
  parameters: {
    backgrounds: {
      options: {
        figma: { name: 'figma', value: '#E2E2E2' },
      },
    },
    a11y: {
      options: {
        /*
         * Opt in to running WCAG 2.x AAA rules
         * Note that you must explicitly re-specify the defaults (all but the last array entry)
         * See https://github.com/dequelabs/axe-core/blob/develop/doc/API.md#options-parameter-examples for more details
         */
        runOnly: ['wcag21a'],
      },
    },
    nextjs: {
      router: {
        pathname: '/',
      },
    },
  },
  initialGlobals: {
    // viewport: { value: 'desktop', isRotated: false },
  },
};

export default preview;
