import { Star as StarIcon } from '@mui/icons-material';
import { Button as MuiButton, IconButton as MuiIconButton } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet, loadingButtonComponentSet } from '@/shared/storybook/constants/button';
import { componentSet as iconButtonComponentSet } from '@/shared/storybook/constants/iconButton';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiButton> = {
  title: 'MUI/Button',
  component: MuiButton,
  parameters: {
    ...createMuiParameters('button'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ButtonTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiButton} args={args} />
);

export const Button: Story = {
  args: { children: 'LABEL' },
  render: ButtonTemplate,
};

const Item = (props: React.ComponentProps<typeof MuiIconButton>) => (
  <MuiIconButton {...props}>
    <StarIcon />
  </MuiIconButton>
);

const IconButtonTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={iconButtonComponentSet} RenderComponent={Item} args={args} />
);

export const IconButton: Story = {
  args: { color: 'primary', size: 'medium', disabled: false },
  render: IconButtonTemplate,
};

const Template: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={loadingButtonComponentSet}
    RenderComponent={MuiButton}
    args={{
      ...args,
      loading: true,
    }}
  />
);

export const LoadingButton: Story = {
  args: { children: 'LABEL' },
  render: Template,
};
