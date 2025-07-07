import type { AccordionProps } from '@mui/material/Accordion';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';
export type FirstOfType = boolean;
export type LastOfType = boolean;
export type ItemProps = AccordionProps & {
  firstOfType: FirstOfType;
  lastOfType: LastOfType;
};
export type GroupItemProps = {
  disabled: AccordionProps['disabled'];
  accordionCount: number;
};
export const defaultExpanded: AccordionProps['defaultExpanded'][] = [false, true];
export const firstOfType = [false, true];
export const lastOfType = [false, true];
export const disabled: AccordionProps['disabled'][] = [false, true];

export const xAxis: XAxis<{
  defaultExpanded: AccordionProps['defaultExpanded'];
  firstOfType: FirstOfType;
}> = defaultExpanded.map((d) =>
  firstOfType.map((f) => ({
    defaultExpanded: d,
    firstOfType: f,
  }))
);

export const yAxis: YAxis<{
  lastOfType: LastOfType;
  disabled: AccordionProps['disabled'];
}> = lastOfType.map((l) =>
  disabled.map((d) => ({
    lastOfType: l,
    disabled: d,
  }))
);

export const componentSet = createComponentSet(xAxis, yAxis);
