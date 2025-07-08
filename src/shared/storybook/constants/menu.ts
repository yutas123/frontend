import type { MenuItemProps } from '@mui/material/MenuItem';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const dense: MenuItemProps['dense'][] = [false, true];
export const disabled: MenuItemProps['disabled'][] = [false, undefined, true];
export const disableGutters: MenuItemProps['disableGutters'][] = [false, true];

export const xAxis: XAxis<{
  dense: MenuItemProps['dense'];
  disabled: MenuItemProps['disabled'];
  selected: MenuItemProps['selected'];
}> = dense.map((de) =>
  disabled.map((di) => {
    const isSelected = di === undefined;
    return {
      dense: de,
      disabled: di,
      selected: isSelected ? true : false,
    };
  })
);

// TODO[CHIN] smallScreenプロパティの追加
export const yAxis: YAxis<{
  disableGutters: MenuItemProps['disableGutters'];
}> = disableGutters.map((dg) => [{ disableGutters: dg }]);

export const componentSet = createComponentSet(xAxis, yAxis);

export const disableGuttersMenuList: MenuItemProps['disableGutters'][] = [false, true];
export const denseMenuList: MenuItemProps['dense'][] = [false, true];
export const disabledMenuList: MenuItemProps['disabled'][] = [false, undefined, true];
export const autoWidth: boolean[] = [false, true];

export const menuListXAxis: XAxis<{
  disableGutters: MenuItemProps['disableGutters'];
  dense: MenuItemProps['dense'];
}> = disableGuttersMenuList.map((dg) =>
  denseMenuList.map((dm) => {
    return {
      disableGutters: dg,
      dense: dm,
    };
  })
);

// TODO[CHIN] smallScreenプロパティの追加
export const menuListYAxis: YAxis<{
  autoWidth: boolean;
}> = autoWidth.map((aw) => [{ autoWidth: aw }]);

export const menuListComponentSet = createComponentSet(menuListXAxis, menuListYAxis);

export const maxHeigth: boolean[] = [false, true];
export const menuAutoWidth: boolean[] = [false, true];
export const menuXAxis: XAxis<{
  maxHeigth: boolean;
}> = maxHeigth.map((mx) => [{ maxHeigth: mx }]);

// TODO[CHIN] smallScreenプロパティの追加
export const menuYAxis: YAxis<{
  autoWidth: boolean;
}> = menuAutoWidth.map((maw) => [{ autoWidth: maw }]);

export const menuComponentSet = createComponentSet(menuXAxis, menuYAxis);
