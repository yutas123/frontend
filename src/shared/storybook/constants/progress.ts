import type CircularProgress from '@mui/material/CircularProgress';
import type { CircularProgressProps } from '@mui/material/CircularProgress';
import type { LinearProgressProps } from '@mui/material/LinearProgress';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export interface CircularProgressWithLabelProps extends React.ComponentProps<typeof CircularProgress> {
  size: number;
  value: number;
}

export const color: LinearProgressProps['color'][] = ['primary', 'inherit', 'secondary'];

export const variant: LinearProgressProps['variant'][] = ['determinate', 'buffer', 'indeterminate'];

export const label: boolean[] = [false, true];

export const xAxis: XAxis<{
  color: LinearProgressProps['color'];
}> = color.map((c) => [{ color: c }]);

export const yAxis: YAxis<{
  variant: LinearProgressProps['variant'];
  label: boolean;
}> = label.map((l) => variant.map((v) => ({ variant: v, label: l })));

export const linearProgressComponentSet = createComponentSet(xAxis, yAxis);

export const circularColor: CircularProgressProps['color'][] = ['primary', 'secondary', 'inherit'];
export const circularSize: number[] = [32, 16];
export const circularXAxis: XAxis<{ size: number }> = circularSize.map((s) => [{ size: s }]);
export const circularYAxis: YAxis<{
  color: CircularProgressProps['color'];
}> = circularColor.map((c) => [{ color: c }]);

export const circularProgressComponentSet = createComponentSet(circularXAxis, circularYAxis);
