import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

/**
 * Vitest Configuration - Simplified Version
 */
const vitestConfig = defineConfig({
  define: {
    'process.env.NEXT_PUBLIC_API_BASE_URL': '"http://localhost:4010"',
    'process.env.NODE_ENV': '"test"',
  },
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json', 'json-summary'],
      reportsDirectory: './coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.stories.{ts,tsx}',
        'src/**/*.test.{ts,tsx}',
        'src/**/*.spec.{ts,tsx}',
        'src/app/**',
        'src/**/types/**',
        'src/**/constants/**',
        'src/shared/storybook/**',
        'src/**/*.config.{ts,tsx}',
        'src/**/index.{ts,tsx}',
        'node_modules/**',
      ],
      thresholds: {
        global: {
          statements: 80,
          branches: 70,
          functions: 80,
          lines: 80,
        },
      },
    },
    projects: [
      // Unit tests - Playwright browser environment
      {
        extends: true,
        test: {
          name: 'unit',
          browser: {
            enabled: true,
            provider: 'playwright',
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: ['./vitest.setup.ts'],
          include: ['src/**/*.test.{ts,tsx}'],
          exclude: ['src/**/components/**/*.spec.{ts,tsx}', 'node_modules/**'],
          globals: true,
        },
      },
      // Component tests - Playwright browser environment + @testing-library/react
      {
        extends: true,
        test: {
          name: 'component',
          browser: {
            enabled: true,
            provider: 'playwright',
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
          setupFiles: ['./vitest.setup.ts'],
          include: ['src/**/components/**/*.spec.{ts,tsx}'],
          exclude: ['src/**/*.test.{ts,tsx}', 'node_modules/**'],
          globals: true,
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
