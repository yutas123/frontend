import type { BadgeProps } from '@mui/material/Badge';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const color: BadgeProps['color'][] = ['default', 'primary', 'secondary', 'error', 'warning', 'info', 'success'];

export const variant: BadgeProps['variant'][] = ['standard', 'dot'];

export const xAxis: XAxis<{
  color: BadgeProps['color'];
}> = color.map((c) => [{ color: c }]);

export const yAxis: YAxis<{
  variant: BadgeProps['variant'];
}> = variant.map((v) => [{ variant: v }]);

export const componentSet = createComponentSet(xAxis, yAxis);
