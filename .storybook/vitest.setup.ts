import * as a11yAddonAnnotations from '@storybook/addon-a11y/preview';
import { setProjectAnnotations } from '@storybook/nextjs-vite';
import { beforeAll } from 'vitest';
import * as previewAnnotations from './preview';

/**
 * vitestの初期化を行います。
 * @see https://storybook.js.org/docs/writing-tests/integrations/vitest-addon#example-configuration-files
 */
const annotations = setProjectAnnotations([previewAnnotations, a11yAddonAnnotations]);

beforeAll(annotations.beforeAll);
