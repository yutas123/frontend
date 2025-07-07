import type { FabProps } from '@mui/material/Fab';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const size: FabProps['size'][] = ['large', 'medium', 'small'];
export const color: FabProps['color'][] = ['default', 'primary', 'secondary', 'inherit'];
export const variant: FabProps['variant'][] = ['extended', undefined];
export const disabled: FabProps['disabled'][] = [false, true];
export const icon: boolean[] = [true, false];

export const fabXAxis: XAxis<{
  color: FabProps['color'];
  variant: FabProps['variant'];
}> = variant.map((v) => color.map((c) => ({ color: c, variant: v })));

export const fabYAxis: YAxis<{
  icon: boolean;
  size: FabProps['size'];
  disabled: FabProps['disabled'];
}> = icon.map((i) => size.flatMap((s) => disabled.map((d) => ({ icon: i, size: s, disabled: d }))));

export const fabComponentSet = createComponentSet(fabXAxis, fabYAxis);
