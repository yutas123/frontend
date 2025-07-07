import type { PaginationProps } from '@mui/material/Pagination';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const disabled: PaginationProps['disabled'][] = [false, true];
export const variant: PaginationProps['variant'][] = ['text', 'outlined'];
export const size: PaginationProps['size'][] = ['large', 'medium', 'small'];
export const shape: PaginationProps['shape'][] = ['circular', 'rounded'];
export const color: PaginationProps['color'][] = ['standard', 'primary', 'secondary'];

export const xAxis: XAxis<{
  shape: PaginationProps['shape'];
  color: PaginationProps['color'];
}> = shape.flatMap((sh) => color.map((c) => [{ shape: sh, color: c }]));

export const yAxis: YAxis<{
  disabled: PaginationProps['disabled'];
  variant: PaginationProps['variant'];
  size: PaginationProps['size'];
}> = disabled.flatMap((d) => variant.flatMap((v) => size.map((s) => [{ disabled: d, variant: v, size: s }])));

export const componentSet = createComponentSet(xAxis, yAxis);
