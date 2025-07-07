import type { ListProps } from '@mui/material/List';
import type { ListItemProps } from '@mui/material/ListItem';
import type { ListItemTextProps } from '@mui/material/ListItemText';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const leftSlot: boolean[] = [true, false];
export const secondary: ListItemTextProps['secondary'][] = [undefined, 'Secondary'];
export const rightSlot: boolean[] = [false, true];
export const divider: ListItemProps['divider'][] = [false, true];
export const disableGutters: ListItemProps['disableGutters'][] = [false, true];
export const dense: ListProps['dense'][] = [false, true];
export const disablePadding: ListItemProps['disablePadding'][] = [false, true];
export const disabled: boolean[] = [false, true];

export const xAxis: XAxis<{
  leftSlot: boolean;
  secondary: ListItemTextProps['secondary'];
  disableGutters: ListItemProps['disableGutters'];
}> = leftSlot.map((ls) =>
  secondary.flatMap((st) =>
    disableGutters.map((dg) => ({
      leftSlot: ls,
      secondary: st,
      disableGutters: dg,
    }))
  )
);

export const yAxis: YAxis<{
  rightSlot: boolean;
  divider: ListItemProps['divider'];
  dense: ListProps['dense'];
  disabled: boolean;
}> = rightSlot.map((rs) =>
  divider.flatMap((d) =>
    dense.flatMap((dn) =>
      disabled.map((dis) => ({
        rightSlot: rs,
        divider: d,
        dense: dn,
        disabled: dis,
      }))
    )
  )
);

export const componentSet = createComponentSet(xAxis, yAxis);

export type ListItemComponentProps = ListItemProps & {
  leftSlot: boolean;
  rightSlot: boolean;
  secondary: ListItemTextProps['secondary'];
  divider: ListItemProps['divider'];
  dense: ListProps['dense'];
  disabled: boolean;
};

export const listXAxis2: XAxis<{
  dense: ListProps['dense'];
}> = dense.map((d) => [{ dense: d }]);

export const listYAxis2: YAxis<{
  disablePadding: ListItemProps['disablePadding'];
}> = disablePadding.map((dp) => [{ disablePadding: dp }]);

export const listComponentSet = createComponentSet(listXAxis2, listYAxis2);
