import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import TabButton, { type TabButtonProps } from '@/shared/ui/TabButton';

const meta: Meta<TabButtonProps> = {
  title: 'UI/TabButton',
  component: TabButton,
  ...createUIComponentMeta('customButton'),
  tags: ['autodocs'],
} satisfies Meta<TabButtonProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: '詳細',
    isSelected: false,
    onClick: () => {
      console.log('clicked');
    },
  },
  render: (args: TabButtonProps) => {
    return <TabButton {...args} />;
  },
};

export const Selected: Story = {
  args: {
    children: '概要',
    isSelected: true,
  },
  render: (args: TabButtonProps) => <TabButton {...args} />,
};

export const WithCaption: Story = {
  args: {
    children: 'リスク一覧',
    caption: '(n件)',
  },
  render: (args: TabButtonProps) => {
    return <TabButton {...args} />;
  },
};

export const WithError: Story = {
  args: {
    children: '不足書類',
    isError: true,
  },
  render: (args: TabButtonProps) => {
    return <TabButton {...args} />;
  },
};
