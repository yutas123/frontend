import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import Attention, { type AttentionProps } from '@/shared/ui/Attention';

const meta: Meta<AttentionProps> = {
  title: 'UI/Attention',
  component: Attention,
  ...createUIComponentMeta('search', 'fullscreen'),
  tags: ['autodocs'],
} satisfies Meta<AttentionProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: '現在、三井物産ダミー駅前ファーストビルディングに限定した回答です。',
    level: 'low',
  },
  render: (args) => <Attention {...args} />,
};

export const Middle: Story = {
  args: {
    children: '現在、三井物産ダミー駅前ファーストビルディングに限定した回答です。',
    level: 'middle',
  },
  render: (args) => <Attention {...args} />,
};

export const AnalyzingStatus: Story = {
  args: {
    children: '現在、三井物産ダミー駅前ファーストビルディングに限定した回答です。',
    level: 'analyzingStatus',
  },
  render: (args) => <Attention {...args} />,
};
