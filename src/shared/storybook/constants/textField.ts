import type { TextFieldProps } from '@mui/material/TextField';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const variant: TextFieldProps['variant'][] = ['standard', 'filled', 'outlined'];
export const size: TextFieldProps['size'][] = ['medium', 'small'];
export const disabled: TextFieldProps['disabled'][] = [false, true];
export const error: TextFieldProps['error'][] = [false, true];
export const value: TextFieldProps['value'][] = ['Value', undefined];

export const xAxis: XAxis<{
  value: TextFieldProps['value'];
  size: TextFieldProps['size'];
}> = value.flatMap((v) => size.map((s) => [{ value: v, size: s }]));
export const yAxis: YAxis<{
  disabled: TextFieldProps['disabled'];
  error: TextFieldProps['error'];
  variant: TextFieldProps['variant'];
}> = error.flatMap((e) =>
  disabled.flatMap((d) => variant.filter(() => !(d && e)).map((v) => [{ disabled: d, error: e, variant: v }]))
);

export const componentSet = createComponentSet(xAxis, yAxis);

export const multilineRows: TextFieldProps['rows'][] = [undefined, 4, 6, 8];
export const minRows: TextFieldProps['minRows'][] = [undefined, 2];
export const maxRows: TextFieldProps['maxRows'][] = [undefined, 6];
export const multilineValue = new Map([
  [
    true,
    {
      value: 'It is a long established fact that a reader will be distracted',
    },
  ],
  [
    false,
    {
      value:
        'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
    },
  ],
]);

export const multilineXAxis: XAxis<{
  rows: TextFieldProps['rows'];
  minRows?: TextFieldProps['minRows'];
}> = multilineRows.flatMap((r) =>
  minRows.filter((min) => !(r === undefined && min !== undefined)).map((_min) => [{ rows: r }])
);

export const multilineYAxis: YAxis<{
  variant: TextFieldProps['variant'];
  maxRows?: TextFieldProps['maxRows'];
}> = maxRows.flatMap((_m) => variant.map((v) => [{ variant: v }]));

export const multilineComponentSet = createComponentSet(multilineXAxis, multilineYAxis);
