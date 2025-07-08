import { Popover as MuiPopover, Paper, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiPopover> = {
  title: 'MUI/Popover',
  component: MuiPopover,
  parameters: {
    ...createMuiParameters('button'),
  },
  argTypes: {
    open: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * figma design kitの構成に合わせている
 */
const PopoverWrapper: Story['render'] = (args) => (
  <MuiPopover {...args}>
    <Paper
      elevation={8}
      sx={{
        width: 232,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Typography variant='body1'>The content of the Popover.</Typography>
    </Paper>
  </MuiPopover>
);

export const Popover: Story = {
  args: {
    open: true,
  },
  render: PopoverWrapper,
};
