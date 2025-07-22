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
      '@': path.resolve(dirname, 'src'),
      '@mui/material/colors': path.resolve(dirname, 'src/shared/ui/colors'),
      crypto: 'crypto-js',
    },
  },
  define: {
    'process.env.NEXT_PUBLIC_API_BASE_URL': '"http://localhost:4010"',
    'process.env.NODE_ENV': '"test"',
  },
  plugins: [react()],
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'text-summary', 'html', 'lcov'],
      reportOnFailure: true,
      all: true,
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'node_modules/**',
        'src/**/*.d.ts',
        'src/**/*.spec.{ts,tsx}',
        'src/**/*.test.{ts,tsx}',
        'src/**/*.stories.{ts,tsx}',
        'src/shared/ui/**',
        'src/shared/storybook/**',
        'src/**/*.config.{ts,js}',
        'src/app/**',
      ],
      thresholds: {
        statements: 0,
        branches: 0,
        functions: 0,
        lines: 0,
      },
    },
    pool: 'forks',
    poolOptions: {
      forks: {
        singleFork: true,
      },
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'app',
          browser: {
            enabled: true,
            provider: 'playwright',
            instances: [{ browser: 'chromium' }],
          },
          include: ['src/**/{feature,features,modules}/**/*.spec.{ts,tsx}'],
          exclude: ['node_modules/**', 'src/shared/ui/**', 'src/shared/storybook/**'],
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
