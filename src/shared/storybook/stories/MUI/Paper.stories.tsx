import { Paper as MuiPaper, type PaperProps } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet } from '@/shared/storybook/constants/paper';

const meta: Meta<typeof MuiPaper> = {
  title: 'MUI/Paper',
  component: MuiPaper,
  parameters: {
    ...createMuiParameters('paper'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const PaperWrapper: React.FC<PaperProps> = (args) => (
  <MuiPaper {...args}>
    <InstanceSlot />
  </MuiPaper>
);

const PaperTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={PaperWrapper} args={args} />
);

export const Paper: Story = {
  render: PaperTemplate,
};
