import type { CardMediaProps } from '@mui/material';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type AspectRatio = '4x3' | '16x9';

export type CardMediaComponentProps = CardMediaProps & {
  aspectRatio: AspectRatio;
};

export const aspectRatios: AspectRatio[] = ['4x3', '16x9'];
export const xAxis: XAxis<Record<string, never>> = [[{}]];

export const yAxis: YAxis<{
  aspectRatio: AspectRatio;
}> = aspectRatios.map((ratio) => [{ aspectRatio: ratio }]);

export const componentSet = createComponentSet(xAxis, yAxis);
