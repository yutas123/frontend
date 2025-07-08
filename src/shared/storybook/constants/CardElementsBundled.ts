import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type CardContent = boolean;
export type CardMedia = boolean;
export type CardActions = boolean;
export type CardHeader = boolean;

export type CardElementsBundledProps = {
  cardContent?: CardContent;
  cardMedia?: CardMedia;
  cardActions?: CardActions;
  cardHeader?: CardHeader;
};

export const cardContent: CardContent[] = [true, false];
export const cardMedia: CardMedia[] = [false, true];

export const cardActions: CardActions[] = [true, false];
export const cardHeader: CardHeader[] = [true, false];

export const xAxis: XAxis<{
  cardContent: CardContent;
  cardMedia: CardMedia;
}> = cardContent.flatMap((cc) => cardMedia.map((cm) => [{ cardContent: cc, cardMedia: cm }]));

export const yAxis: YAxis<{
  cardActions: CardActions;
  cardHeader: CardHeader;
}> = cardActions.flatMap((ca) => cardHeader.map((ch) => [{ cardActions: ca, cardHeader: ch }]));

export const componentSet = createComponentSet(xAxis, yAxis);
