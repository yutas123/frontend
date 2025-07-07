import {
  FormControl as MuiFormControl,
  FormHelperText as MuiFormHelperText,
  FormLabel as MuiFormLabel,
  InputLabel as MuiInputLabel,
} from '@mui/material';
import type { FormHelperTextProps } from '@mui/material/FormHelperText';
import type { FormLabelProps } from '@mui/material/FormLabel';
import type { InputLabelProps } from '@mui/material/InputLabel';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import {
  componentSet,
  formHelperTextComponentSet,
  formLabelComponentSet,
} from '@/shared/storybook/constants/formElements';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiFormControl> = {
  title: 'MUI/Form Elements',
  component: MuiFormControl,
  parameters: {
    ...createMuiParameters('tab'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// <InputLabel>
const InputLabelItem: React.FC<InputLabelProps> = (props) => {
  const { disabled, color, error } = props;
  return (
    <MuiInputLabel color={color} disabled={disabled} error={error} focused>
      label
    </MuiInputLabel>
  );
};

const InputLabelTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={InputLabelItem} args={args} />
);

export const InputLabel: Story = {
  args: {},
  render: InputLabelTemplate,
};

// <FormLabel>
const FormLabelItem = (props: {
  color: InputLabelProps['color'];
  disabled: FormLabelProps['disabled'];
  error: FormLabelProps['error'];
}) => {
  const { disabled, color, error } = props;
  return (
    <MuiFormLabel color={color} disabled={disabled} error={error} focused>
      label
    </MuiFormLabel>
  );
};

const FormLabelTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={formLabelComponentSet} RenderComponent={FormLabelItem} args={args} />
);

export const FormLabel: Story = {
  render: FormLabelTemplate,
};

// <FormHelperText>
const formHelperTextItem = (props: {
  disabled: FormHelperTextProps['disabled'];
  error: FormHelperTextProps['error'];
}) => {
  const { disabled, error } = props;
  return (
    <MuiFormHelperText disabled={disabled} error={error}>
      Helper text
    </MuiFormHelperText>
  );
};

const formHelperTextTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={formHelperTextComponentSet} RenderComponent={formHelperTextItem} args={args} />
);

export const formHelperText: Story = {
  render: formHelperTextTemplate,
};
