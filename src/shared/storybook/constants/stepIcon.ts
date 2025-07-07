import type { StepProps } from '@mui/material/';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const active: StepProps['active'][] = [false];
export const completed: StepProps['completed'][] = [false, true];

export const xAxis: XAxis<{
  [key: string]: never;
}> = [[{}]];

export const yAxis: YAxis<{
  completed: StepProps['completed'];
  active: StepProps['active'];
}> = completed.map((c) => [
  {
    completed: c,
    active: false,
  },
]);
export const componentSet = createComponentSet(xAxis, yAxis);
