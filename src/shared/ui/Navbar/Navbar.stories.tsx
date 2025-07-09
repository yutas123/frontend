import { Business, Person, Search } from '@mui/icons-material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { Navbar as NavbarComponent } from '@/shared/ui/Navbar';

const meta: Meta<typeof NavbarComponent> = {
  title: 'UI/Navbar',
  component: NavbarComponent,
  ...createUIComponentMeta('navbar'),
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
    },
  },

  tags: ['autodocs'],
  argTypes: {},
} satisfies Meta<typeof NavbarComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

const NavbarWrapper = (_args: Story['args']) => {
  const pathname = usePathname();
  const navbarItem = useMemo(() => {
    return [
      {
        title: '横断検索',
        icon: <Search fontSize='small' />,
        active: pathname === '/search',
        link: '/search',
      },
      {
        title: '物件一覧',
        icon: <Business fontSize='small' />,
        active: pathname === '/property',
        link: '/property',
      },
      {
        title: 'テナント一覧',
        icon: <Person fontSize='small' />,
        active: pathname === '/lease',
        link: '/lease',
      },
    ];
  }, [pathname]);

  return <NavbarComponent navbarItem={navbarItem} />;
};

export const Navbar: Story = {
  render: (args) => <NavbarWrapper {...args} />,
};
