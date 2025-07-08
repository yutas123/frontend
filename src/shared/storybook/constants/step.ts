import type { StepperProps } from '@mui/material/Stepper';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

type Icon = 'inactive' | 'active' | 'completed' | 'error' | 'warning' | 'info' | 'success';

export type Optional = boolean;

export type StepExtendedProps = StepperProps & {
  optional: Optional;
  icon: Icon;
};

export const icon: Icon[] = ['inactive', 'active', 'completed', 'error', 'warning', 'info', 'success'];

export const optional: Optional[] = [true, false];
export const alternativeLabel: StepperProps['alternativeLabel'][] = [true, false];

export const xAxis: XAxis<{ icon: Icon }> = icon.map((icon) => [{ icon }]);
export const yAxis: YAxis<{
  optional: Optional;
  alternativeLabel: StepperProps['alternativeLabel'];
}> = optional.flatMap((o) => alternativeLabel.map((a) => [{ optional: o, alternativeLabel: a }]));

export const componentSet = createComponentSet(xAxis, yAxis);
