import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const states = ['enabled', 'disabled', 'hover', 'selected', 'today', 'pressed', 'selectedDisabled'] as const;

export type DateCellState = (typeof states)[number];

export const xAxis: XAxis<Record<string, never>> = [[{}]];

export const yAxis: YAxis<{
  state: DateCellState;
}> = states.map((state) => [{ state }]);

export const componentSet = createComponentSet(xAxis, yAxis);
