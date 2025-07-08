import { CorporateFare, Person, Search } from '@mui/icons-material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { type NavButtonProps, NavbarButton } from '@/shared/ui/Navbar/Button';

const iconMap = {
  Person: <Person />,
  Search: <Search />,
  CorporateFare: <CorporateFare />,
};

type StoryArgs = Omit<NavButtonProps, 'icon'> & {
  icon?: keyof typeof iconMap;
};

const meta: Meta<StoryArgs> = {
  title: 'UI/NavbarButton',
  component: NavbarButton,
  ...createUIComponentMeta('navbar'),
  tags: ['autodocs'],
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
  argTypes: {
    active: {
      control: { type: 'boolean' },
      description: 'ボタンのアクティブ状態',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      control: { type: 'text' },
      description: 'ボタンのテキスト内容',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '横断検索' },
      },
    },
    icon: {
      control: 'select',
      options: Object.keys(iconMap),
      description: 'ボタンのアイコン',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Person' },
      },
    },
  },
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    active: false,
    children: '横断検索',
    icon: 'Person',
  },
  render: ({ icon, ...args }) => <NavbarButton {...args} icon={icon ? iconMap[icon] : undefined} />,
};
