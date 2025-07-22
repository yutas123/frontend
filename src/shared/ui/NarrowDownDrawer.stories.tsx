import { Button, Stack } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import NarrowDownDrawer, { type NarrowDownDrawerProps } from '@/shared/ui/NarrowDownDrawer';
import Search from '@/shared/ui/Search';

const meta: Meta<NarrowDownDrawerProps> = {
  title: 'UI/NarrowDownDrawer',
  component: NarrowDownDrawer,
  ...createUIComponentMeta('narrowDown', 'fullscreen'),
  tags: ['autodocs'],
} satisfies Meta<NarrowDownDrawerProps>;

export default meta;

type Story = StoryObj<typeof meta>;

const InteractiveTemplate: Story['render'] = (args) => {
  const [open, setOpen] = useState(args.open || false);

  return <NarrowDownDrawer {...args} open={open} onToggle={() => setOpen(!open)} />;
};

export const Default: Story = {
  args: {
    open: true,
    title: '絞り込み検索',
    items: [
      {
        label: 'その他項目',
        children: <Search showIcon={false} placeholder='単語を入力してください' />,
      },
    ],
  },
  render: InteractiveTemplate,
};

export const Closed: Story = {
  args: {
    open: false,
    title: '絞り込み検索',
    items: [
      {
        label: 'その他項目',
        children: <Search showIcon={false} placeholder='単語を入力してください' />,
      },
    ],
    actions: (
      <>
        <Stack bgcolor='common.white' borderRadius={1}>
          <Button variant='outlined' color='inherit'>
            クリア
          </Button>
        </Stack>
        <Button variant='contained' color='primary'>
          絞り込む
        </Button>
      </>
    ),
  },
  render: InteractiveTemplate,
};
