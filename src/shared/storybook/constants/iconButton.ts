import type { IconButtonProps } from '@mui/material/IconButton';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const size: IconButtonProps['size'][] = ['medium', 'small', 'large'];
export const color: IconButtonProps['color'][] = [
  'primary',
  'secondary',
  'error',
  'warning',
  'info',
  'success',
  'inherit',
];
export const disabled: IconButtonProps['disabled'][] = [false, true];

export const xAxis: XAxis<{
  color: IconButtonProps['color'];
}> = color.map((c) => [{ color: c }]);

export const yAxis: YAxis<{
  size: IconButtonProps['size'];
  disabled: IconButtonProps['disabled'];
}> = size.map((s) => disabled.map((d) => ({ size: s, disabled: d })));

export const componentSet = createComponentSet(xAxis, yAxis);
