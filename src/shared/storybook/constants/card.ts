import type { CardProps } from '@mui/material';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type Blank = boolean;
export type SmallScreen = boolean;

export type CardComponentProps = CardProps & {
  blank: Blank;
  smallScreen: SmallScreen;
};

export const blank: Blank[] = [false, true];
export const smallScreen: SmallScreen[] = [false, true];

export const xAxis: XAxis<{
  blank: Blank;
}> = blank.map((b) => [{ blank: b }]);

export const yAxis: YAxis<{
  smallScreen: SmallScreen;
}> = smallScreen.map((s) => [{ smallScreen: s }]);

export const componentSet = createComponentSet(xAxis, yAxis);
