import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import SidePeak, { type SidePeakProps } from '@/shared/ui/SidePeak';

const meta: Meta<SidePeakProps> = {
  title: 'UI/SidePeak',
  component: SidePeak,
  ...createUIComponentMeta('sidePeak'),
  tags: ['autodocs'],
} satisfies Meta<SidePeakProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Title',
    actionLabel: 'ACTION',
    secondaryActionLabel: 'ACTION',
    onAction: () => console.log('Primary action clicked'),
    onSecondaryAction: () => console.log('Secondary action clicked'),
    children: [<InstanceSlot sx={{ minHeight: '100vh' }} />],
    isOpen: true,
  },
  render: (args) => <SidePeak {...args} />,
};
