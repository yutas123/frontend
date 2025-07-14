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
    expand: {
      control: { type: 'boolean' },
      description: '展開状態',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    isExpanded: {
      control: { type: 'boolean' },
      description: '展開状態',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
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

export const IconButton: Story = {
  args: {
    placeholder: 'クリックして展開',
    searchValue: '',
    expand: false,
    isExpanded: false,
  },
  render: (args) => <Search {...args} />,
};

export const Comparison: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
      <div>
        <h3>展開済み (input=true)</h3>
        <Search placeholder='入力してください' expand={true} isExpanded={true} />
      </div>
      <div>
        <h3>アイコンボタン (input=false) - クリックして展開</h3>
        <Search placeholder='クリックして展開' expand={false} isExpanded={false} />
      </div>
    </div>
  ),
};
