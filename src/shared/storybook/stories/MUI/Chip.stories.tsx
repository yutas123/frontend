import { Chip as MuiChip } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet } from '@/shared/storybook/constants/chip';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiChip> = {
  title: 'MUI/Chip',
  component: MuiChip,
  parameters: {
    ...createMuiParameters('chip'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ChipTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiChip} args={args} />
);

export const Chip: Story = {
  args: { label: 'Chip' },
  render: ChipTemplate,
};
