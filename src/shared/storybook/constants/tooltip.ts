import type { TooltipProps } from '@mui/material/Tooltip';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const placement: TooltipProps['placement'][] = ['top', 'bottom', 'left', 'right'];

export const arrow: TooltipProps['arrow'][] = [false, true];

export const xAxis: XAxis<{
  placement: TooltipProps['placement'];
}> = placement.map((p) => [{ placement: p }]);

export const yAxis: YAxis<{
  arrow: TooltipProps['arrow'];
}> = arrow.map((a) => [{ arrow: a }]);

export const componentSet = createComponentSet(xAxis, yAxis);

export const customXAxis: XAxis<Record<string, never>> = [[{}]];

export const customYAxis: YAxis<{
  placement: TooltipProps['placement'];
  arrow: TooltipProps['arrow'];
}> = placement
  .flatMap((p) => arrow.map((a) => ({ placement: p, arrow: a })))
  .filter((combo) => combo.arrow === true || combo.placement === 'top')
  .map((combo) => [combo]);

export const customTooltipComponentSet = createComponentSet(customXAxis, customYAxis);
