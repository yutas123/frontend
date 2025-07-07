import type { TypographyProps } from '@mui/material/Typography';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: TypographyProps['variant'][] = [
  'body1',
  'body2',
  'subtitle1',
  'subtitle2',
  'overline',
  'caption',
  'button',
  'h6',
  'h5',
  'h4',
  'h3',
  'h2',
  'h1',
];

export const gutterBottom: TypographyProps['gutterBottom'][] = [false, true];

export const xAxis: XAxis<{
  gutterBottom: TypographyProps['gutterBottom'];
}> = gutterBottom.map((g) => [{ gutterBottom: g }]);

export const yAxis: YAxis<{
  variant: TypographyProps['variant'];
}> = variant.map((v) => [{ variant: v }]);

export const componentSet = createComponentSet(xAxis, yAxis);
