import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { Search, type SearchProps } from '@/shared/ui/Search';

const meta: Meta<SearchProps> = {
  title: 'UI/Search',
  component: Search,
  ...createUIComponentMeta('search'),
  tags: ['autodocs'],
  argTypes: {
    searchValue: {
      control: { type: 'text' },
      description: '検索フィールドの値',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
      },
    },
    placeholder: {
      control: { type: 'text' },
      description: 'プレースホルダーテキスト',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Search' },
      },
    },
    disabled: {
      control: { type: 'boolean' },
      description: '無効状態',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onSearch: {
      action: 'searched',
      description: '検索実行時のコールバック',
      table: {
        type: { summary: '(value: string) => void' },
      },
    },
  },
} satisfies Meta<SearchProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Search',
    searchValue: '',
  },
  render: (args) => <Search {...args} />,
};
