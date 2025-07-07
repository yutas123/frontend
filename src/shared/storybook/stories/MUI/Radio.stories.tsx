import {
  FormControl,
  FormControl as MuiFormControl,
  FormControlLabel as MuiFormControlLabel,
  FormHelperText as MuiFormHelperText,
  FormLabel as MuiFormLabel,
  Radio as MuiRadio,
  RadioGroup as MuiRadioGroup,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import {
  componentSet,
  formControlLabelComponentSet,
  radioGroupComponentSet,
  radioGroupWithFormComponentSet,
} from '@/shared/storybook/constants/radio';

const meta: Meta<typeof MuiRadio> = {
  title: 'MUI/Radio',
  component: MuiRadio,
  parameters: {
    ...createMuiParameters('radio'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const RadioTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiRadio} args={args} />
);

export const Radio: Story = {
  render: RadioTemplate,
};

const FormControlLabelItem = (props: React.ComponentProps<typeof MuiFormControlLabel>) => (
  <MuiFormControlLabel {...props} control={<MuiRadio />} label='Label' />
);

const FormControlLabelTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={formControlLabelComponentSet} RenderComponent={FormControlLabelItem} args={args} />
);

export const FormControlLabel: Story = {
  render: FormControlLabelTemplate,
};

const RadioGroupItem = (props: { row: boolean; radiosCount: number; disabled: boolean }) => {
  const { row, radiosCount, disabled } = props;

  return (
    <FormControl>
      <MuiRadioGroup row={row} defaultValue='option1'>
        {Array.from({ length: radiosCount }, (_, i) => (
          <MuiFormControlLabel
            key={i}
            value={`option${i + 1}`}
            control={<MuiRadio />}
            label='Label'
            disabled={disabled}
          />
        ))}
      </MuiRadioGroup>
    </FormControl>
  );
};

const RadioGroupTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={radioGroupComponentSet} RenderComponent={RadioGroupItem} args={args} />
);

export const RadioGroup: Story = {
  render: RadioGroupTemplate,
};

const RadioGroupWithFormItem = (props: {
  formLabel: boolean;
  radiosCount: number;
  formHelperText: boolean;
  disabled: boolean;
  error: boolean;
}) => {
  const { formLabel, radiosCount, formHelperText, disabled, error } = props;

  return (
    <MuiFormControl component='fieldset' disabled={disabled}>
      {formLabel && (
        <MuiFormLabel component='legend' error={error}>
          Label
        </MuiFormLabel>
      )}
      <MuiRadioGroup defaultValue='option1'>
        {Array.from({ length: radiosCount }, (_, i) => (
          <MuiFormControlLabel
            key={i}
            value={`option${i + 1}`}
            control={<MuiRadio />}
            label='Label'
            disabled={disabled}
          />
        ))}
      </MuiRadioGroup>
      {formHelperText && <MuiFormHelperText error={error}>Helper text</MuiFormHelperText>}
    </MuiFormControl>
  );
};

const RadioGroupWithFormTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={radioGroupWithFormComponentSet}
    RenderComponent={RadioGroupWithFormItem}
    args={args}
  />
);

export const RadioGroupWithForm: Story = {
  render: RadioGroupWithFormTemplate,
};
