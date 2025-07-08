import {
  Checkbox as MuiCheckbox,
  FormControlLabel as MuiFormControlLabel,
  FormGroup as MuiFormGroup,
  FormHelperText as MuiFormHelperText,
  FormLabel as MuiFormLabel,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import {
  componentSet,
  formControlLabelComponentSet,
  formGroupComponentSet,
} from '@/shared/storybook/constants/checkbox';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiCheckbox> = {
  title: 'MUI/Checkbox',
  component: MuiCheckbox,
  parameters: {
    ...createMuiParameters('checkbox'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const CheckboxTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiCheckbox} args={args} />
);

export const Checkbox: Story = {
  args: {},
  render: CheckboxTemplate,
};

const FormControlLabelItem = (props: React.ComponentProps<typeof MuiFormControlLabel>) => (
  <MuiFormControlLabel {...props} control={<MuiCheckbox />} label='Label' />
);

const FormControlLabelTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={formControlLabelComponentSet} RenderComponent={FormControlLabelItem} args={args} />
);

export const FormControlLabel: Story = {
  args: {},
  render: FormControlLabelTemplate,
};

const FormGroupItem = (props: {
  helperText: boolean;
  checkboxCount: number;
  formLabel: boolean;
  disabled: boolean;
  error: boolean;
}) => {
  const { helperText, checkboxCount, formLabel, disabled, error } = props;

  return (
    <MuiFormGroup>
      {formLabel && <MuiFormLabel error={error}>Label</MuiFormLabel>}
      {Array.from({ length: checkboxCount }, (_, i) => (
        <MuiFormControlLabel key={i} control={<MuiCheckbox />} label='Label' disabled={disabled} />
      ))}
      {helperText && <MuiFormHelperText error={error}>Helper text</MuiFormHelperText>}
    </MuiFormGroup>
  );
};

const FormGroupTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={formGroupComponentSet} RenderComponent={FormGroupItem} args={args} />
);

export const FormGroup: Story = {
  args: {},
  render: FormGroupTemplate,
};
