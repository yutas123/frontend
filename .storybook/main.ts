import type { StorybookConfig } from '@storybook/nextjs-vite';
import mdxMermaid from 'mdx-mermaid';

const config: StorybookConfig = {
  framework: '@storybook/nextjs-vite',
  stories: [
    '../src/shared/storybook/stories/docs/**/*.mdx',
    '../src/modules/**/*.stories.@(ts|tsx)',
    '../src/feature/**/*.stories.@(ts|tsx)',
    '../src/shared/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    '@storybook/addon-themes', // MUIテーマの再現
    '@storybook/addon-vitest', // CLIでのテストにvitestサポート
    '@chromatic-com/storybook', // ローカルでChromaticによるビジュアルテスト
    '@storybook/addon-a11y', // アクセシビリティチェック
    '@storybook/addon-designs',
    {
      name: '@storybook/addon-docs', // ドキュメントの生成
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [[mdxMermaid, { output: 'svg' }]],
          },
        },
      },
    },
  ],
  core: {
    // Viteをビルドツールとして使用
    builder: '@storybook/builder-vite',
  },
  features: {
    developmentModeForBuild: true,
  },
  async viteFinal(config, { configType }) {
    const { mergeConfig } = await import('vite');

    if (configType === 'DEVELOPMENT') {
      // Your development configuration goes here
    }
    if (configType === 'PRODUCTION') {
      // Your production configuration goes here.
    }
    return mergeConfig(config, {
      // Your environment configuration here
    });
  },
  docs: {
    defaultName: 'Document',
  },
};

export default config;
