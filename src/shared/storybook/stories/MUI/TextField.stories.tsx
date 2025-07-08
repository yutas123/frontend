import { boxClasses, TextField as MuiTextField } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet, multilineComponentSet, multilineValue } from '@/shared/storybook/constants/textField';

const meta: Meta<typeof MuiTextField> = {
  title: 'MUI/TextField',
  component: MuiTextField,
  parameters: {
    ...createMuiParameters('textfield'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const TextFieldTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={componentSet}
    RenderComponent={MuiTextField}
    args={args}
    sx={{
      [`& .${boxClasses.root}`]: {
        minWidth: 220,
      },
    }}
  />
);

export const TextField: Story = {
  args: {
    label: 'Label',
  },
  render: TextFieldTemplate,
};

const MultilineTemplate: Story['render'] = (args) => {
  const value = multilineValue.get(!!args.minRows)!.value;
  return (
    <ComponentSetTable
      componentSet={multilineComponentSet}
      RenderComponent={MuiTextField}
      args={{
        ...args,
        value,
      }}
      sx={{
        [`& .${boxClasses.root}`]: {
          minWidth: 220,
        },
      }}
    />
  );
};

export const Multiline: Story = {
  args: {
    multiline: true,
    label: 'Label',
  },
  render: MultilineTemplate,
};
