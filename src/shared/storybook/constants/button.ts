import type { ButtonProps } from '@mui/material/Button';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: ButtonProps['variant'][] = ['contained', 'outlined', 'text'];
export const size: ButtonProps['size'][] = ['large', 'medium', 'small'];
export const color: ButtonProps['color'][] = ['primary', 'secondary', 'error', 'warning', 'info', 'success', 'inherit'];
export const disabled: ButtonProps['disabled'][] = [false, true];
export const loadingPosition: ButtonProps['loadingPosition'][] = ['start', 'end', 'center'];

export const xAxis: XAxis<{
  color: ButtonProps['color'];
  variant: ButtonProps['variant'];
}> = color.map((c) => variant.map((v) => ({ color: c, variant: v })));

export const yAxis: YAxis<{
  size: ButtonProps['size'];
  disabled: ButtonProps['disabled'];
}> = size.map((s) => disabled.map((d) => ({ size: s, disabled: d })));

export const componentSet = createComponentSet(xAxis, yAxis);

export const LoadingButtonXAxis: XAxis<{
  variant: ButtonProps['variant'];
}> = variant.map((v) => [{ variant: v }]);

export const LoadingButtonYAxis: YAxis<{
  size: ButtonProps['size'];
}> = size.map((s) => [{ size: s, loading: true, loadingPosition: 'start' }]);

export const loadingButtonComponentSet = createComponentSet(LoadingButtonXAxis, LoadingButtonYAxis);
