import type { ChipProps } from '@mui/material/Chip';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: ChipProps['variant'][] = ['filled', 'outlined'];
export const size: ChipProps['size'][] = ['medium', 'small'];
export const color: ChipProps['color'][] = ['default', 'primary', 'secondary', 'error', 'warning', 'info', 'success'];
export const disabled: ChipProps['disabled'][] = [false, true];

export const xAxis: XAxis<{
  color: ChipProps['color'];
  variant: ChipProps['variant'];
}> = color.map((c) => variant.map((v) => ({ color: c, variant: v })));

export const yAxis: YAxis<{
  size: ChipProps['size'];
  disabled: ChipProps['disabled'];
}> = size.map((s) => disabled.map((d) => ({ size: s, disabled: d })));

export const componentSet = createComponentSet(xAxis, yAxis);
