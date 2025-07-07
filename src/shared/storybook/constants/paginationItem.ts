import type { PaginationItemProps } from '@mui/material/PaginationItem';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type Icon = boolean;

export type PaginationItemExtraProps = PaginationItemProps & {
  icon: Icon;
};

export const disabled: PaginationItemProps['disabled'][] = [false, true];
export const shape: PaginationItemProps['shape'][] = ['circular', 'rounded'];
export const size: PaginationItemProps['size'][] = ['large', 'medium', 'small'];
export const selected: PaginationItemProps['selected'][] = [false, true];
export const color: PaginationItemProps['color'][] = ['standard', 'primary', 'secondary'];
export const variant: PaginationItemProps['variant'][] = ['text', 'outlined'];
export const icon: Icon[] = [false, true];

export const xAxis: XAxis<{
  color: PaginationItemProps['color'];
  variant: PaginationItemProps['variant'];
  icon: Icon;
}> = color
  .flatMap((c) =>
    variant.flatMap((v) => {
      const iconValues = c === 'standard' ? [false, true] : [false];
      return iconValues.map((i) => ({ color: c, variant: v, icon: i }));
    })
  )
  .map((item) => [item]);

export const yAxis: YAxis<{
  disabled: PaginationItemProps['disabled'];
  shape: PaginationItemProps['shape'];
  size: PaginationItemProps['size'];
  selected: PaginationItemProps['selected'];
}> = disabled
  .flatMap((d) =>
    shape.flatMap((sh) =>
      size.flatMap((si) => {
        const selectedValues = d === true ? [false] : [false, true];
        return selectedValues.map((se) => ({
          disabled: d,
          shape: sh,
          size: si,
          selected: se,
        }));
      })
    )
  )
  .map((item) => [item]);

export const componentSet = createComponentSet(xAxis, yAxis);
