import { Skeleton as MuiSkeleton } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet } from '@/shared/storybook/constants/skeleton';

const meta: Meta<typeof MuiSkeleton> = {
  title: 'MUI/Skeleton',
  component: MuiSkeleton,
  parameters: {
    ...createMuiParameters('skeleton'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SkeletonTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiSkeleton} />
);

export const Skeleton: Story = {
  render: SkeletonTemplate,
};
