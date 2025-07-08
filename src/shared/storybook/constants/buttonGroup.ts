import type { ButtonGroupProps } from '@mui/material/ButtonGroup';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export interface ButtonOption {
  label: string;
  value: string;
  disabled?: boolean;
}
export const labelOptions: ButtonOption[] = [
  { label: 'LABEL', value: 'label1' },
  { label: 'LABEL', value: 'label2' },
  { label: 'LABEL', value: 'label3' },
];

export const variant: ButtonGroupProps['variant'][] = ['contained', 'text', 'outlined'];

export const color: ButtonGroupProps['color'][] = [
  'primary',
  'secondary',
  'error',
  'warning',
  'info',
  'success',
  'inherit',
];

export const orientation: ButtonGroupProps['orientation'][] = ['horizontal', 'vertical'];

export const xAxis: XAxis<{
  variant: ButtonGroupProps['variant'];
}> = variant.map((v) => [{ variant: v }]);

export const yAxis: YAxis<{
  orientation: ButtonGroupProps['orientation'];
  color: ButtonGroupProps['color'];
}> = orientation.map((o) => color.map((c) => ({ color: c, orientation: o })));

export const componentSet = createComponentSet(xAxis, yAxis);
