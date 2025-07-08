import type { Meta } from '@storybook/react-vite';
import { designUrls, getThemeDesignUrl } from './design-urls';

export const muiParameters: Meta['parameters'] = {
  layout: 'centered',
  a11y: { test: 'off' },
  // chromatic: { disableSnapshot: true },
  design: {
    type: 'figma',
    url: designUrls.mui.alert,
  },
};

export const createMuiParameters = (componentName: keyof typeof designUrls.mui): Meta['parameters'] => ({
  ...muiParameters,
  design: {
    type: 'figma',
    url: getThemeDesignUrl(componentName),
  },
});
