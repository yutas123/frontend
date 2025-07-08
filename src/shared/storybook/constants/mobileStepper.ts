import type { MobileStepperProps } from '@mui/material';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: MobileStepperProps['variant'][] = ['text', 'dots', 'progress'];
export const xAxis: XAxis<Record<string, never>> = [[{}]];

export const yAxis: YAxis<{ variant: MobileStepperProps['variant'] }> = variant.map((v) => [{ variant: v }]);

export const componentSet = createComponentSet(xAxis, yAxis);
