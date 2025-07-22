import type { TypographyProps } from '@mui/material/Typography';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: TypographyProps['variant'][] = [
  'body_sm_regular',
  'body_sm_bold',
  'body_md_regular',
  'body_md_bold',
  'title_sm_regular',
  'title_sm_bold',
  'title_m_regular',
  'title_m_bold',
  'title_l_regular',
  'title_l_bold',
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
