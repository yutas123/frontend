import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

/**
 * Vitest Configuration - Simplified Version
 */
const vitestConfig = defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@mui/material/colors': path.resolve(__dirname, 'src/shared/ui/colors'),
      crypto: 'crypto-js',
    },
  },
  define: {
    'process.env.NEXT_PUBLIC_API_BASE_URL': '"http://localhost:4010"',
    'process.env.NODE_ENV': '"test"',
  },
  plugins: [react()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'component',
          browser: {
            enabled: true,
            provider: 'playwright',
            instances: [{ browser: 'chromium' }],
          },
          include: ['src/**/{feature,modules}/**/*.spec.{ts,tsx}'],
          exclude: ['node_modules/**', 'src/shared/libs/pdfjs/test/**'],
        },
      },
      // Storybook tests
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
            storybookScript: 'bun run storybook --ci',
            disableAddonDocs: true,
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            provider: 'playwright',
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: ['./.storybook/vitest.setup.ts'],
        },
      },
    ],
  },
});

export default mergeConfig(viteConfig, vitestConfig);
