import { Backdrop as MuiBackdrop } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiBackdrop> = {
  title: 'MUI/Backdrop',
  component: MuiBackdrop,
  parameters: {
    ...createMuiParameters('backdrop'),
  },
  argTypes: {
    open: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SimpleBackdrop: Story['render'] = (args) => <MuiBackdrop {...args} />;

export const Backdrop: Story = {
  render: SimpleBackdrop,
  args: {
    open: true,
  },
};
