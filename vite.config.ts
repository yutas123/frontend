import { defineConfig, type UserConfig } from 'vite';
import tsconfig from 'vite-tsconfig-paths';
import preserveDirectives from './src/shared/storybook/plugins/preserveDirectives';

const viteConfig: UserConfig = {
  plugins: [preserveDirectives(), tsconfig()],
};

export default defineConfig(viteConfig);
