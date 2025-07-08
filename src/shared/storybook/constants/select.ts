import type { FormControlProps } from '@mui/material/FormControl';
import type { SelectProps } from '@mui/material/Select';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type SizeType = FormControlProps['size'];
export type ErrorType = FormControlProps['error'];

export type SelectItemProps = {
  size: SizeType;
  hasValue: boolean;
  disabled: FormControlProps['disabled'];
  error: ErrorType;
  variant: SelectProps['variant'];
};

const size: SizeType[] = ['medium', 'small'];
const hasValue: boolean[] = [true, false];
const disabled: FormControlProps['disabled'][] = [false, true, undefined];
const variant: SelectProps['variant'][] = ['standard', 'filled', 'outlined'];

export const xAxis: XAxis<{
  size: SizeType;
}> = size.map((s) => [{ size: s }]);

export const yAxis: YAxis<{
  hasValue: boolean;
  disabled: FormControlProps['disabled'];
  error: ErrorType;
  variant: SelectProps['variant'];
}> = hasValue.flatMap((hv) =>
  disabled.map((d) =>
    variant.map((v) => {
      const isError = d === undefined;
      return {
        hasValue: hv,
        disabled: d,
        error: isError ? true : false,
        variant: v,
      };
    })
  )
);

export const componentSet = createComponentSet(xAxis, yAxis);
