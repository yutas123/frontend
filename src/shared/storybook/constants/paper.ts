import type { PaperProps } from '@mui/material/Paper';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: PaperProps['variant'][] = ['elevation', 'outlined'];
export const square: PaperProps['square'][] = [false, true];
export const elevation: PaperProps['elevation'][] = [1, 0, ...Array.from({ length: 23 }, (_, i) => i + 2)];

export const xAxis: XAxis<{
  variant: PaperProps['variant'];
  square: PaperProps['square'];
}> = variant.map((v) => square.map((s) => ({ variant: v, square: s })));

export const yAxis: YAxis<{
  elevation: PaperProps['elevation'];
}> = elevation.map((e) => [{ elevation: e }]);

export const componentSet = createComponentSet(xAxis, yAxis);
