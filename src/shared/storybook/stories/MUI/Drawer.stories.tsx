import { Drawer, Paper } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof Drawer> = {
  title: 'MUI/Drawer',
  component: Drawer,
  parameters: {
    ...createMuiParameters('drawer'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Drawer open>
      <Paper>
        <InstanceSlot />
      </Paper>
    </Drawer>
  ),
};
