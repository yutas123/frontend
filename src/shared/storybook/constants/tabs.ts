import type { TabProps } from '@mui/material/Tab';
import type { TabsProps } from '@mui/material/Tabs';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

// <Tab>
export type TabColor = undefined | 'primary' | 'secondary';

export type TabItemProps = TabsProps & {
  tabColor: TabColor;
  icon: TabProps['icon'];
  iconPosition: TabProps['iconPosition'];
  text: boolean;
  active: boolean;
  orientation: TabsProps['orientation'];
  disabled: TabProps['disabled'];
};

export const icon: boolean[] = [true, false];
export const tabColor: TabColor[] = [undefined, 'primary', 'secondary'];
export const iconPosition: TabProps['iconPosition'][] = ['start', 'top', 'end'];
export const text: boolean[] = [true, false];
export const active: boolean[] = [true, false];
export const orientation: TabsProps['orientation'][] = ['horizontal', 'vertical'];
export const disabled: TabProps['disabled'][] = [false, true];

export const xAxis: XAxis<{
  icon: boolean;
  tabColor: TabColor;
  iconPosition: TabProps['iconPosition'];
}> = icon.flatMap((i) =>
  tabColor.map((c) =>
    iconPosition.map((ip) => ({
      icon: i,
      tabColor: c,
      indicatorColor: c,
      iconPosition: ip,
    }))
  )
);

export const yAxis: YAxis<{
  text: boolean;
  active: boolean;
  orientation: TabsProps['orientation'];
  disabled: TabProps['disabled'];
}> = text.flatMap((t) =>
  active.flatMap((a) =>
    orientation.map((o) => disabled.map((d) => ({ text: t, active: a, orientation: o, disabled: d })))
  )
);

export const componentSet = createComponentSet(xAxis, yAxis);

// <Tabs>
const scrollVisible: TabsProps['visibleScrollbar'][] = [false, true];
const smallScreen: TabsProps['scrollButtons'][] = [false, true];
const variant: TabsProps['variant'][] = ['standard', 'scrollable', 'fullWidth'];

export const TabsXAxis: XAxis<{
  scrollVisible: TabsProps['visibleScrollbar'];
  smallScreen: TabsProps['scrollButtons'];
}> = scrollVisible.map((sv) => smallScreen.map((ss) => ({ scrollVisible: sv, smallScreen: ss })));

export const TabsYAxis: YAxis<{
  variant: TabsProps['variant'];
  orientation: TabsProps['orientation'];
}> = variant.map((v) => orientation.map((o) => ({ variant: v, orientation: o })));

export const tabsComponentSet = createComponentSet(TabsXAxis, TabsYAxis);
