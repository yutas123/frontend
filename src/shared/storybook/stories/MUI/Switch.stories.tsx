import {
  FormControl as MuiFormControl,
  FormControlLabel as MuiFormControlLabel,
  FormGroup as MuiFormGroup,
  FormHelperText as MuiFormHelperText,
  FormLabel as MuiFormLabel,
  Switch as MuiSwitch,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet, formControlLabelComponentSet, formGroupComponentSet } from '@/shared/storybook/constants/switch';

const meta: Meta<typeof MuiSwitch> = {
  title: 'MUI/Switch',
  component: MuiSwitch,
  parameters: {
    ...createMuiParameters('switch'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SwitchTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiSwitch} args={args} />
);

export const Switch: Story = {
  args: { checked: true },
  render: SwitchTemplate,
};

const FormControlLabelItem = (props: React.ComponentProps<typeof MuiFormControlLabel>) => (
  <MuiFormControlLabel {...props} control={<MuiSwitch />} label='Label' />
);

const FormControlLabelTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={formControlLabelComponentSet} RenderComponent={FormControlLabelItem} args={args} />
);

export const FormControlLabel: Story = {
  render: FormControlLabelTemplate,
};

const FormGroupItem = (props: {
  formLabel: boolean;
  switchsCount: number;
  formHelperText: boolean;
  disabled: boolean;
  error: boolean;
}) => {
  const { formLabel, switchsCount, formHelperText, disabled, error } = props;

  return (
    <MuiFormControl>
      {formLabel && (
        <MuiFormLabel component='legend' error={error}>
          Label
        </MuiFormLabel>
      )}
      <MuiFormGroup>
        {Array.from({ length: switchsCount }, (_, i) => (
          <MuiFormControlLabel
            key={i}
            value={`option${i + 1}`}
            control={<MuiSwitch />}
            label='Label'
            disabled={disabled}
          />
        ))}
      </MuiFormGroup>
      {formHelperText && <MuiFormHelperText error={error}>Helper text</MuiFormHelperText>}
    </MuiFormControl>
  );
};

const fomrGroupSwitchTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={formGroupComponentSet} RenderComponent={FormGroupItem} args={args} />
);

export const fomrGroupSwitch: Story = {
  render: fomrGroupSwitchTemplate,
};
