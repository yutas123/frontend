import type { LinkProps } from '@mui/material/Link';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const underline: LinkProps['underline'][] = ['always', 'hover', 'none'];
export const color: LinkProps['color'][] = ['primary', 'inherit'];

export const xAxis: XAxis<{
  underline: LinkProps['underline'];
}> = underline.map((u) => [{ underline: u }]);

export const yAxis: YAxis<{
  color: LinkProps['color'];
}> = color.map((c) => [{ color: c }]);

export const componentSet = createComponentSet(xAxis, yAxis);
