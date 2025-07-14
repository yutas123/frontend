import type { Meta } from '@storybook/nextjs-vite';
import { designUrls, getUIComponentDesignUrl } from './design-urls';

export const uiComponentsParameters: Meta['parameters'] = {
  layout: 'centered',
  design: {
    type: 'figma',
    url: designUrls.ui.navbar,
  },
  tags: ['autodocs'],
};

export const createUIComponentParameters = (componentName: keyof typeof designUrls.ui): Meta['parameters'] => ({
  ...uiComponentsParameters,
  design: {
    type: 'figma',
    url: getUIComponentDesignUrl(componentName),
  },
});

export const createUIComponentMeta = (
  componentName: keyof typeof designUrls.ui,
  layout?: 'centered' | 'fullscreen'
) => ({
  parameters: {
    ...createUIComponentParameters(componentName),
    layout: layout || 'centered',
  },
  globals: {
    backgrounds: { value: 'figma' },
  },
});
