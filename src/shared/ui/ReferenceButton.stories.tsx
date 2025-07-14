import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import ReferenceButton, { type ReferenceButtonProps } from '@/shared/ui/ReferenceButton';

const meta: Meta<ReferenceButtonProps> = {
  title: 'UI/ReferenceButton',
  component: ReferenceButton,
  ...createUIComponentMeta('customButton'),
  tags: ['autodocs'],
} satisfies Meta<ReferenceButtonProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: '参照箇所',
    onClick: () => {
      console.log('clicked');
    },
  },
  render: (args) => <ReferenceButton {...args} />,
};
