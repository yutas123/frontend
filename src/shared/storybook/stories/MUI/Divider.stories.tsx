import { Box, Divider as MuiDivider } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiDivider> = {
  title: 'MUI/Divider',
  component: MuiDivider,
  parameters: {
    ...createMuiParameters('divider'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
  },
  render: (args) => (
    <Box sx={{ width: '220px', height: '1px' }}>
      <MuiDivider {...args} />
    </Box>
  ),
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <Box sx={{ width: '1px', height: '220px' }}>
      <MuiDivider {...args} />
    </Box>
  ),
};
