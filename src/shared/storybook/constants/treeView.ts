import type { TreeItemProps } from '@mui/x-tree-view/TreeItem';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

// <Tab>
export const spacing: boolean[] = [false, true];
export const disabled: TreeItemProps['disabled'][] = [false, true];
export const state: (boolean | undefined)[] = [undefined, false, true];
export const selected: boolean[] = [false, true];

export const xAxis: XAxis<{
  spacing: boolean;
  disabled: TreeItemProps['disabled'];
}> = spacing.map((s) => disabled.map((d) => ({ spacing: s, disabled: d })));

export const yAxis: YAxis<{
  state: boolean | undefined;
  selected: boolean;
}> = state.map((st) => selected.map((se) => ({ state: st, selected: se })));

export const componentSet = createComponentSet(xAxis, yAxis);
