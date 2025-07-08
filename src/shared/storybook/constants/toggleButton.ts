import type { ToggleButtonProps } from '@mui/material/ToggleButton';
import type { ToggleButtonGroupProps } from '@mui/material/ToggleButtonGroup';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const disabled: ToggleButtonProps['disabled'][] = [false, true];
export const size: ToggleButtonProps['size'][] = ['large', 'medium', 'small'];
export const selected: ToggleButtonProps['selected'][] = [false, true];

export const toggleButtonXAxis: XAxis<{
  disabled: ToggleButtonProps['disabled'];
}> = disabled.map((d) => [{ disabled: d }]);

export const toggleButtonYAxis: YAxis<{
  size: ToggleButtonProps['size'];
  selected: ToggleButtonProps['selected'];
}> = size.map((s) => selected.map((d) => ({ size: s, selected: d })));

export const toggleButtonComponentSet = createComponentSet(toggleButtonXAxis, toggleButtonYAxis);

export const toggleButtonGroupSize: ToggleButtonGroupProps['size'][] = ['medium', 'small', 'large'];
export const orientation: ToggleButtonGroupProps['orientation'][] = ['horizontal', 'vertical'];
export const single: boolean[] = [false, true];

export const toggleButtonGroupXAxis: XAxis<{
  size: ToggleButtonGroupProps['size'];
}> = toggleButtonGroupSize.map((s) => [{ size: s }]);

export const toggleButtonGroupYAxis: YAxis<{
  orientation: ToggleButtonGroupProps['orientation'];
  single: boolean;
}> = orientation.map((o) => single.map((s) => ({ orientation: o, single: s })));

export const toggleButtonGroupComponentSet = createComponentSet(toggleButtonGroupXAxis, toggleButtonGroupYAxis);
