import type { FormControlLabelProps } from '@mui/material/FormControlLabel';
import type { FormLabelProps } from '@mui/material/FormLabel';
import type { RadioProps } from '@mui/material/Radio';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const color: RadioProps['color'][] = ['primary', 'default', 'secondary', 'error', 'warning', 'info', 'success'];

export const checked: RadioProps['checked'][] = [false, true];

export const disabled: RadioProps['disabled'][] = [false, true];

export const size: RadioProps['size'][] = ['medium', 'small', 'large'];

export const xAxis: XAxis<{
  size: RadioProps['size'];
  disabled: RadioProps['disabled'];
}> = size.map((s) => disabled.map((d) => ({ size: s, disabled: d })));

export const yAxis: YAxis<{
  checked: RadioProps['checked'];
  color: RadioProps['color'];
}> = checked.map((c) => color.map((d) => ({ checked: c, color: d })));

export const componentSet = createComponentSet(xAxis, yAxis);

export const labelPlacement: FormControlLabelProps['labelPlacement'][] = ['end', 'start', 'top', 'bottom'];

export const FormControlLabelXAxis: XAxis<{
  disabled: FormControlLabelProps['disabled'];
}> = disabled.map((d) => [{ disabled: d }]);

export const FormControlLabelYAxis: YAxis<{
  labelPlacement: FormControlLabelProps['labelPlacement'];
}> = labelPlacement.map((p) => [{ labelPlacement: p }]);

export const formControlLabelComponentSet = createComponentSet(FormControlLabelXAxis, FormControlLabelYAxis);

export const row: boolean[] = [false, true];
export const radiosCount: number[] = [3, 5];

export const radioGroupDisabled: FormControlLabelProps['disabled'][] = [false, true];

export const RadioGroupXAxis: XAxis<{
  disabled: FormControlLabelProps['disabled'];
}> = radioGroupDisabled.map((d) => [{ disabled: d }]);

export const RadioGroupYAxis: YAxis<{
  row: boolean;
  radiosCount: number;
}> = radiosCount.map((c) => row.map((r) => ({ row: r, radiosCount: c })));

export const radioGroupComponentSet = createComponentSet(RadioGroupXAxis, RadioGroupYAxis);

export const formLabel: boolean[] = [true, false];
export const formHelperText: boolean[] = [true, false];

export const radioGroupWithFormXAxis: XAxis<{
  formLabel: boolean;
}> = formLabel.map((l) => [{ formLabel: l, radiosCount: 3 }]);

export const formError: FormLabelProps['error'][] = [false, true];
export const formLabelDisabled: FormControlLabelProps['disabled'][] = [false, true];

export const radioGroupWithFormYAxis: YAxis<{
  formHelperText: boolean;
  disabled: FormControlLabelProps['disabled'];
  error: FormLabelProps['error'];
}> = formHelperText.flatMap((h) =>
  formError.map((e) => {
    if (e === true) {
      return [{ formHelperText: h, error: e, disabled: false }];
    } else {
      return formLabelDisabled.map((d) => ({
        formHelperText: h,
        error: e,
        disabled: d,
      }));
    }
  })
);

export const radioGroupWithFormComponentSet = createComponentSet(radioGroupWithFormXAxis, radioGroupWithFormYAxis);
