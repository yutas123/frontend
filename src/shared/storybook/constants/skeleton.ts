import type { SkeletonProps } from '@mui/material/Skeleton';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: SkeletonProps['variant'][] = ['text', 'circular', 'rectangular'];

const skeletonConfigs = {
  text: { width: 210, height: 20 },
  circular: { width: 80, height: 80, sx: { margin: '0 auto' } },
  rectangular: { width: 210, height: 120 },
} as const;

export const yAxis: YAxis<{
  variant: SkeletonProps['variant'];
  width: number;
  height: number;
  sx?: object;
}> = variant.map((v) => [{ variant: v, ...skeletonConfigs[v as keyof typeof skeletonConfigs] }]);

export const xAxis: XAxis<Record<string, never>> = [[{}]];

export const componentSet = createComponentSet(xAxis, yAxis);
