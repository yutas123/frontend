import type { TypographyProps } from '@mui/material/Typography';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: TypographyProps['variant'][] = [
  'body_sm_Regular',
  'body_sm_Bold',
  'body_m_Regular',
  'body_m_Bold',
  'title_sm_Regular',
  'title_sm_Bold',
  'title_m_Regular',
  'title_m_Bold',
  'title_l_Regular',
  'title_l_Bold',
  'caption',
  'button',
  'h6',
  'h5',
  'h4',
  'h3',
  'h2',
  'h1',
  'overline',
];

export const gutterBottom: TypographyProps['gutterBottom'][] = [false, true];

export const xAxis: XAxis<{
  gutterBottom: TypographyProps['gutterBottom'];
}> = gutterBottom.map((g) => [{ gutterBottom: g }]);

export const yAxis: YAxis<{
  variant: TypographyProps['variant'];
}> = variant.map((v) => [{ variant: v }]);

export const componentSet = createComponentSet(xAxis, yAxis);
