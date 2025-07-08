import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const orientation: ('portrait' | 'landscape')[] = ['portrait', 'landscape'];

export const view: ('day' | 'hours')[] = ['day', 'hours'];

export const xAxis: XAxis<{
  orientation: 'portrait' | 'landscape';
}> = orientation.map((o) => [{ orientation: o }]);

export const yAxis: YAxis<{
  view: 'day' | 'hours';
}> = [view.map((v) => ({ view: v }))];

export const componentSet = createComponentSet(xAxis, yAxis);
