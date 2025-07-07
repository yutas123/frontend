import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { Title, type TitleProps } from '@/shared/ui/Title';

const meta: Meta<TitleProps> = {
  title: 'UI/Title',
  component: Title,
  ...createUIComponentMeta('title'),
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'タイトルのテキスト',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Title' },
      },
    },
  },
} satisfies Meta<TitleProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'Title',
  },
  render: (args) => <Title {...args} />,
};
