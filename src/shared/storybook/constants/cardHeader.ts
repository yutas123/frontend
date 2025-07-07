import type { CardHeaderProps } from '@mui/material';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type ShowSubheader = boolean;
export type ShowAction = boolean;
export type ShowAvatar = boolean;

export type CardHeaderComponentProps = CardHeaderProps & {
  showSubheader?: ShowSubheader;
  showAction?: ShowAction;
  showAvatar?: ShowAvatar;
};

export const showSubheader: ShowSubheader[] = [false, true];
export const showAction: ShowAction[] = [false, true];
export const showAvatar: ShowAvatar[] = [false, true];

export const xAxis: XAxis<{
  showSubheader: ShowSubheader;
}> = showSubheader.map((s) => [{ showSubheader: s }]);

export const yAxis: YAxis<{
  showAction: ShowAction;
  showAvatar: ShowAvatar;
}> = showAction.flatMap((act) => showAvatar.map((a) => [{ showAction: act, showAvatar: a }]));

export const componentSet = createComponentSet(xAxis, yAxis);
