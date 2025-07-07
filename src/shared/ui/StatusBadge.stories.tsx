import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { StatusBadge, type StatusBadgeProps } from '@/shared/ui/StatusBadge';

const meta: Meta<StatusBadgeProps> = {
  title: 'UI/StatusBadge',
  component: StatusBadge,
  ...createUIComponentMeta('statusBadge'),
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['filled', 'outlined'],
      description: 'バッジの種類',
      table: {
        type: { summary: 'StatusBadgeVariant' },
        defaultValue: { summary: 'filled' },
      },
    },
    text: {
      control: { type: 'text' },
      description: 'バッジのテキスト',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Badge' },
      },
    },
    showIcon: {
      control: { type: 'boolean' },
      description: 'アイコンの表示',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium'],
      description: 'バッジのサイズ',
      table: {
        type: { summary: 'StatusBadgeSize' },
        defaultValue: { summary: 'medium' },
      },
    },
  },
} satisfies Meta<StatusBadgeProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'Badge',
    showIcon: true,
    size: 'medium',
    variant: 'filled',
  },
  render: (args) => <StatusBadge {...args} />,
};
