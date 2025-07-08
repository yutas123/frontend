import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const deviceTypes = ['Mobile', 'Desktop'] as const;
export type DeviceType = (typeof deviceTypes)[number];

export const xAxis: XAxis<Record<string, never>> = [[{}]];

export const yAxis: YAxis<{
  deviceType: DeviceType;
}> = deviceTypes.map((deviceType) => [{ deviceType }]);

export const componentSet = createComponentSet(xAxis, yAxis);
