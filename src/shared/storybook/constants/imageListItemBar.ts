import type { ImageListItemBarProps } from '@mui/material/ImageListItemBar';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const position: ImageListItemBarProps['position'][] = ['bottom'];
export const actionPosition: ImageListItemBarProps['actionPosition'][] = ['right', 'left'];

export const xAxis: XAxis<{
  position: ImageListItemBarProps['position'];
}> = position.map((p) => [{ position: p }]);

export const yAxis: YAxis<{
  actionPosition: ImageListItemBarProps['actionPosition'];
}> = actionPosition.map((ap) => [{ actionPosition: ap }]);

export const componentSet = createComponentSet(xAxis, yAxis);
