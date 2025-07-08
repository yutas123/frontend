import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const clearable: boolean[] = [false, true];

export const xAxis: XAxis<Record<string, never>> = [[{}]];

export const yAxis: YAxis<{
  clearable: boolean;
}> = [clearable.map((c) => ({ clearable: c }))];

export const componentSet = createComponentSet(xAxis, yAxis);
