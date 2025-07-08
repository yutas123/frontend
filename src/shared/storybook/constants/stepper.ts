import type { StepperProps } from '@mui/material/Stepper';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type Optional = boolean;
export type SmallScreen = boolean;

export type StepperExtendedProps = StepperProps & {
  optional: Optional;
  smallScreen: SmallScreen;
  showInstanceSlot?: boolean;
};

export const orientation: StepperProps['orientation'][] = ['horizontal', 'vertical'];
export const optional: Optional[] = [false, true];
export const alternativeLabel: StepperProps['alternativeLabel'][] = [true, false];
export const smallScreen: SmallScreen[] = [false, true];

export const xAxis: XAxis<{
  orientation: StepperProps['orientation'];
  optional: Optional;
}> = orientation.flatMap((o) => optional.map((op) => [{ orientation: o, optional: op }]));

export const yAxis: YAxis<{
  alternativeLabel: StepperProps['alternativeLabel'];
  smallScreen: SmallScreen;
}> = alternativeLabel.flatMap((a) => smallScreen.map((s) => [{ alternativeLabel: a, smallScreen: s }]));

export const componentSet = createComponentSet(xAxis, yAxis);
