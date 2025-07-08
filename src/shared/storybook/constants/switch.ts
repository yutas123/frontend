import type { FormControlLabelProps } from '@mui/material/FormControlLabel';
import type { FormLabelProps } from '@mui/material/FormLabel';
import type { SwitchProps } from '@mui/material/Switch';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export const size: SwitchProps['size'][] = ['medium', 'small'];
export const color: SwitchProps['color'][] = ['primary', 'default', 'secondary', 'error', 'warning', 'info', 'success'];
export const disabled: SwitchProps['disabled'][] = [false, true];
export const checked: SwitchProps['checked'][] = [true, false];

// <Switch>
export const xAxis: XAxis<{
  size: SwitchProps['size'];
  disabled: SwitchProps['disabled'];
}> = size.map((s) => disabled.map((d) => ({ size: s, disabled: d })));

export const yAxis: YAxis<{
  checked: SwitchProps['checked'];
  color: SwitchProps['color'];
}> = checked.map((ch) => color.map((co) => ({ checked: ch, color: co })));

export const componentSet = createComponentSet(xAxis, yAxis);

// <FormControlLabel> | Switch
export const labelPlacement: FormControlLabelProps['labelPlacement'][] = ['end', 'bottom', 'start', 'top'];
export const FormControlLabelXAxis: XAxis<{
  disabled: FormControlLabelProps['disabled'];
}> = disabled.map((d) => [{ disabled: d }]);

export const FormControlLabelYAxis: YAxis<{
  labelPlacement: FormControlLabelProps['labelPlacement'];
}> = labelPlacement.map((p) => [{ labelPlacement: p }]);

export const formControlLabelComponentSet = createComponentSet(FormControlLabelXAxis, FormControlLabelYAxis);

// <FormGroup> | <Checkbox>
export const formLabel: boolean[] = [true, false];
export const switchsCount: number[] = [3, 5];
export const formHelperText: boolean[] = [true, false];
export const formError: FormLabelProps['error'][] = [false, true];
export const formLabelDisabled: FormControlLabelProps['disabled'][] = [false, true];

export const FormGroupXAxis: XAxis<{
  formLabel: boolean;
  switchsCount: number;
}> = formLabel.map((f) => switchsCount.map((sc) => ({ formLabel: f, switchsCount: sc })));

export const FormGroupYAxis: YAxis<{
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

export const formGroupComponentSet = createComponentSet(FormGroupXAxis, FormGroupYAxis);
