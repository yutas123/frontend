import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const viewType = ['day', 'hours'] as const;

export const xAxis: XAxis<{ variant?: 'mobile' }> = [[{ variant: 'mobile' }]];

export const yAxis: YAxis<{
  openTo?: 'day' | 'hours';
}> = viewType.map((openTo) => [{ openTo }]);

export const componentSet = createComponentSet(xAxis, yAxis);
