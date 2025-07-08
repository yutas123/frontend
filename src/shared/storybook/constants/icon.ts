import type { IconProps } from '@mui/material/Icon';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const fontSize: IconProps['fontSize'][] = ['medium', 'large', 'small', 'inherit'];

export const iconType = ['svg', 'font'] as const;

export const xAxis: XAxis<{
  iconType: (typeof iconType)[number];
}> = iconType.map((type) => [{ iconType: type }]);

export const yAxis: YAxis<{
  fontSize: IconProps['fontSize'];
}> = fontSize.map((size) => [{ fontSize: size }]);

export const componentSet = createComponentSet(xAxis, yAxis);
