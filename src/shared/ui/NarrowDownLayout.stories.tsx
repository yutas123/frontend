import { Button, drawerClasses, Stack } from '@mui/material';
import Container from '@mui/material/Container';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useEffect, useState } from 'react';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import NarrowDownLayout, { type NarrowDownLayoutProps } from '@/shared/ui/NarrowDownLayout';
import NarrowDownDrawer from './NarrowDownDrawer';

const meta: Meta<NarrowDownLayoutProps> = {
  title: 'UI/NarrowDownLayout',
  component: NarrowDownLayout,
  ...createUIComponentMeta('narrowDown'),
  tags: ['autodocs'],
} satisfies Meta<NarrowDownLayoutProps>;

export default meta;

type Story = StoryObj<typeof meta>;

const DRAWER_WIDTH = 296;
const DRAWER_HEIGHT = 92;

const Sidebar = ({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) => {
  return (
    <NarrowDownDrawer
      title='絞り込み検索'
      items={[
        {
          label: 'その他項目',
          children: <InstanceSlot />,
        },
        {
          label: 'その他項目',
          children: <InstanceSlot />,
        },
        {
          label: 'その他項目',
          children: <InstanceSlot />,
        },
        {
          label: 'その他項目',
          children: <InstanceSlot />,
        },
        {
          label: 'その他項目',
          children: <InstanceSlot />,
        },
        {
          label: 'その他項目',
          children: <InstanceSlot />,
        },
        {
          label: 'その他項目',
          children: <InstanceSlot />,
        },
      ]}
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        [`& .${drawerClasses.paper}`]: {
          width: DRAWER_WIDTH,
          overflow: 'visible',
          height: `calc(100vh - ${DRAWER_HEIGHT}px)`,
          top: DRAWER_HEIGHT,
          backgroundColor: (theme) => theme.palette.secondaryBlueGray['800'],
        },
      }}
      actions={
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
      }
      open={isOpen}
      onToggle={onToggle}
    />
  );
};
const InteractiveTemplate: Story['render'] = (args) => {
  const [open, setOpen] = useState(args.isOpen || false);
  const toggleDrawer = () => setOpen(!open);

  useEffect(() => {
    setOpen(args.isOpen || false);
  }, [args.isOpen]);

  return (
    <NarrowDownLayout {...args} sidebar={<Sidebar isOpen={open} onToggle={toggleDrawer} />} isOpen={open}>
      <Container>
        <InstanceSlot />
      </Container>
    </NarrowDownLayout>
  );
};

export const Default: Story = {
  args: {
    isOpen: true,
  },
  render: InteractiveTemplate,
};
