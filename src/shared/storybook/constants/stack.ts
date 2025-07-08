import type { StackProps } from '@mui/material/Stack';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type StackComponentProps = StackProps & {
  instances: number;
};

export const direction: StackProps['direction'][] = ['row', 'column'];
export const instances: number[] = [2, 1, 3, 4, 5];
export const spacing: StackProps['spacing'][] = [1, 0, 2, 3, 4, 5, 6, 7, 8];

export const xAxis: XAxis<{
  direction: StackProps['direction'];
}> = direction.map((d) => [{ direction: d }]);

export const yAxis: YAxis<{
  instances: number;
  spacing: StackProps['spacing'];
}> = instances.map((i) => spacing.map((s) => ({ instances: i, spacing: s })));

export const componentSet = createComponentSet(xAxis, yAxis);
