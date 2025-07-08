import { defineConfig, type UserConfig } from 'vite';
import tsconfig from 'vite-tsconfig-paths';
import preserveDirectives from './src/shared/storybook/plugins/preserveDirectives';

const viteConfig: UserConfig = {
  plugins: [
    tsconfig({
      root: __dirname,
    }),
    preserveDirectives(),
  ],
};

export default defineConfig(viteConfig);
