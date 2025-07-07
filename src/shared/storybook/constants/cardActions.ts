import type { CardActionsProps } from '@mui/material';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type ShowAction = boolean;

export type CardActionsComponentProps = CardActionsProps & {
  showAction1?: ShowAction;
  showAction2?: ShowAction;
  showAction3?: ShowAction;
};

export const showAction1: ShowAction[] = [true, false];
export const showAction2: ShowAction[] = [true, false];
export const showAction3: ShowAction[] = [false, true];

export const xAxis: XAxis<{
  showAction2: ShowAction;
}> = showAction2.map((a2) => [{ showAction2: a2 }]);

export const yAxis: YAxis<{
  showAction1: ShowAction;
  showAction3: ShowAction;
}> = showAction1.flatMap((a1) =>
  showAction3.map((a3) => [
    {
      showAction1: a1,
      showAction3: a3,
    },
  ])
);

export const componentSet = createComponentSet(xAxis, yAxis);
