import { Business, Person, Search } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { Layout as LayoutComponent } from '@/shared/ui/Layout';
import { Navbar } from '@/shared/ui/Navbar';

const meta: Meta<typeof LayoutComponent> = {
  title: 'UI/Layout',
  component: LayoutComponent,
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
    },
  },
  globals: {
    backgrounds: { value: 'figma' },
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      description: 'メインコンテンツ',
      table: {
        type: { summary: 'React.ReactNode' },
      },
    },
    navbar: {
      description: 'ナビゲーションバー',
      table: {
        type: { summary: 'React.ReactNode' },
      },
    },
    sidebar: {
      description: 'サイドバー',
      table: {
        type: { summary: 'React.ReactNode' },
      },
    },
  },
} satisfies Meta<typeof LayoutComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

const SampleContent = () => (
  <Box sx={{ p: 3 }}>
    <Typography variant='h4' gutterBottom>
      サンプルコンテンツ
    </Typography>
    <Typography variant='body1' paragraph>
      これはレイアウトコンポーネントのサンプルコンテンツです。
    </Typography>
    <Typography variant='body1' paragraph>
      Navbar とサイドバーが正しく表示されているかを確認できます。
    </Typography>
    <Box
      sx={{
        height: '80vh',
        backgroundColor: 'grey.100',
        borderRadius: 1,
        p: 2,
      }}
    >
      <Typography variant='body2' color='text.secondary'>
        コンテンツエリア（スクロール確認用の高さ）
      </Typography>
    </Box>
  </Box>
);

const NavbarComponent = (args: Story['args']) => {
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

  return (
    <LayoutComponent {...args} navbar={<Navbar navbarItem={navbarItem} />}>
      <SampleContent />
    </LayoutComponent>
  );
};

export const Layout: Story = {
  render: (args) => <NavbarComponent {...args} />,
};
