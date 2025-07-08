import type { CheckboxProps } from '@mui/material/Checkbox';
import type { FormControlLabelProps } from '@mui/material/FormControlLabel';
import type { FormLabelProps } from '@mui/material/FormLabel';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const color: CheckboxProps['color'][] = [
  'primary',
  'default',
  'secondary',
  'error',
  'warning',
  'info',
  'success',
];

export const indeterminate: CheckboxProps['indeterminate'][] = [false, true];

export const checked: CheckboxProps['checked'][] = [false, true];

export const disabled: CheckboxProps['disabled'][] = [false, true];

export const size: CheckboxProps['size'][] = ['large', 'medium', 'small'];

export const xAxis: XAxis<{
  indeterminate: CheckboxProps['indeterminate'];
  color: CheckboxProps['color'];
}> = indeterminate.map((i) => color.map((c) => ({ indeterminate: i, color: c })));

export const yAxis: YAxis<{
  checked: CheckboxProps['checked'];
  size: CheckboxProps['size'];
  disabled: CheckboxProps['disabled'];
}> = checked.flatMap((c) => size.map((s) => disabled.map((d) => ({ size: s, checked: c, disabled: d }))));

export const componentSet = createComponentSet(xAxis, yAxis);

export const labelPlacement: FormControlLabelProps['labelPlacement'][] = ['end', 'start', 'top', 'bottom'];

export const FormControlLabelXAxis: XAxis<{
  disabled: FormControlLabelProps['disabled'];
}> = disabled.map((d) => [{ disabled: d }]);

export const FormControlLabelYAxis: YAxis<{
  labelPlacement: FormControlLabelProps['labelPlacement'];
}> = labelPlacement.map((p) => [{ labelPlacement: p }]);

export const formControlLabelComponentSet = createComponentSet(FormControlLabelXAxis, FormControlLabelYAxis);

export const helperText: boolean[] = [true, false];
export const checkboxCount: number[] = [3, 5];

export const FormGroupXAxis: XAxis<{
  helperText: boolean;
  checkboxCount: number;
}> = helperText.map((h) => checkboxCount.map((c) => ({ helperText: h, checkboxCount: c })));

export const formLabel: boolean[] = [true, false];
export const formError: FormLabelProps['error'][] = [false, true];
export const formLabelDisabled: FormControlLabelProps['disabled'][] = [false, true];

export const FormGroupYAxis: YAxis<{
  formLabel: boolean;
  disabled: FormControlLabelProps['disabled'];
  error: FormLabelProps['error'];
}> = formLabel.flatMap((l) =>
  formError.map((e) => {
    if (e === true) {
      return [{ formLabel: l, error: e, disabled: false }];
    } else {
      return formLabelDisabled.map((d) => ({
        formLabel: l,
        error: e,
        disabled: d,
      }));
    }
  })
);

export const formGroupComponentSet = createComponentSet(FormGroupXAxis, FormGroupYAxis);
