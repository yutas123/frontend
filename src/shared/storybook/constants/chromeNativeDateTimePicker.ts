import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

type PickerType = 'datetime' | 'date' | 'time';
export const pickerType: PickerType[] = ['datetime', 'date', 'time'];

export const variant = ['default'] as const;

export const xAxis: XAxis<{
  variant: (typeof variant)[number];
}> = variant.map((v) => [{ variant: v }]);

export const yAxis: YAxis<{
  pickerType: PickerType;
}> = pickerType.map((type) => [{ pickerType: type }]);

export const componentSet = createComponentSet(xAxis, yAxis);
