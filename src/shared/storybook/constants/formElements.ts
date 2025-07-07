import type { FormHelperTextProps } from '@mui/material/FormHelperText';
import type { FormLabelProps } from '@mui/material/FormLabel';
import type { InputLabelProps } from '@mui/material/InputLabel';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

// <InputLabel>
export const disabled: InputLabelProps['disabled'][] = [false, true];
export const error: InputLabelProps['error'][] = [false, true];
export const color: InputLabelProps['color'][] = [
  undefined,
  'primary',
  'secondary',
  'error',
  'warning',
  'info',
  'success',
];

export const xAxis: XAxis<{
  error: InputLabelProps['error'];
  disabled: InputLabelProps['disabled'];
}> = error
  .flatMap((e) => disabled.map((d) => ({ error: e, disabled: d })))
  .filter((item) => !(item.error === true && item.disabled === true))
  .map((item) => [item]);

export const yAxis: YAxis<{
  color: InputLabelProps['color'];
}> = color.map((c) => [{ color: c }]);

export const componentSet = createComponentSet(xAxis, yAxis);

// <FormLabel>
export const formLabelDisabled: FormLabelProps['disabled'][] = [false, true];
export const formLabelError: FormLabelProps['error'][] = [false, true];
export const formLabelColor: FormLabelProps['color'][] = [
  'primary',
  'secondary',
  'error',
  'warning',
  'info',
  'success',
];
export const formLabelXAxis: XAxis<{
  error: FormLabelProps['error'];
  disabled: FormLabelProps['disabled'];
}> = formLabelError
  .flatMap((e) => formLabelDisabled.map((d) => ({ error: e, disabled: d })))
  .filter((item) => !(item.error === true && item.disabled === true))
  .map((item) => [item]);

export const formLabelYAxis: YAxis<{
  color: FormLabelProps['color'];
}> = formLabelColor.map((c) => [{ color: c }]);

export const formLabelComponentSet = createComponentSet(formLabelXAxis, formLabelYAxis);

// <FormHelperText>
export const formHelperTextDisabled: FormLabelProps['disabled'][] = [false, true];
export const formHelperTextError: FormLabelProps['error'][] = [false, true];
export const formHelperTextXAxis: XAxis<{ display: boolean }> = [[{ display: true }]];

export const formHelperTextYAxis: YAxis<{
  error: FormHelperTextProps['error'];
  disabled: FormHelperTextProps['disabled'];
}> = formHelperTextError
  .flatMap((e) => formHelperTextDisabled.map((d) => ({ error: e, disabled: d })))
  .filter((item) => !(item.error === true && item.disabled === true))
  .map((item) => [item]);

export const formHelperTextComponentSet = createComponentSet(formHelperTextXAxis, formHelperTextYAxis);
