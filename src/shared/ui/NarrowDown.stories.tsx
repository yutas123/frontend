import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import NarrowDown, { type NarrowDownProps } from '@/shared/ui/NarrowDown';

const meta: Meta<NarrowDownProps> = {
  title: 'UI/NarrowDown',
  component: NarrowDown,
  ...createUIComponentMeta('narrowDown'),
  tags: ['autodocs'],
} satisfies Meta<NarrowDownProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isOpen: true,
    onClick: () => {
      console.log('clicked');
    },
  },
  render: (args) => {
    return <NarrowDown {...args} />;
  },
};
