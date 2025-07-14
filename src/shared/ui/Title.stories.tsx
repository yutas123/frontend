import { Close, MoreHoriz, Share } from '@mui/icons-material';
import { Box, Button, IconButton, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { Title as TitleComponent } from '@/shared/ui/Title';
import { Search } from './Search';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof TitleComponent> = {
  title: 'UI/Title',
  component: TitleComponent,
  ...createUIComponentMeta('title', 'fullscreen'),
  tags: ['autodocs'],
  argTypes: {
    leftSlot: {
      control: false,
      description: 'Array of left slot items (React nodes)',
    },
    centerSlot: {
      control: false,
      description: 'Array of center slot items (React nodes)',
    },
    rightSlot: {
      control: false,
      description: 'Array of right slot items (React nodes)',
    },
  },
} satisfies Meta<typeof TitleComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: {
    leftSlot: [<InstanceSlot key='left-1' sx={{ minWidth: 60 }} />],
    centerSlot: [<InstanceSlot key='center-1' sx={{ maxWidth: 400, width: '100%', minWidth: 60, minHeight: 32 }} />],
    rightSlot: [
      <InstanceSlot key='right-1' sx={{ minWidth: 60 }} />,
      <InstanceSlot key='right-2' sx={{ minWidth: 60 }} />,
    ],
  },
};

export const TitleDefault: Story = {
  args: {
    leftSlot: [
      <Typography key='left-1' variant='body_md_bold'>
        Page Title
      </Typography>,
    ],
    centerSlot: [
      <Box key='center-1' sx={{ width: '100%', maxWidth: 400 }}>
        <Search key='center-1' sx={{ width: '100%' }} placeholder='入力してください' color='white' />
      </Box>,
    ],
    rightSlot: [
      <Box key='right-1' sx={{ display: 'flex', minWidth: 85 }}>
        <Button variant='contained' startIcon={<Share />}>
          共有
        </Button>
      </Box>,
      <Box key='right-2' sx={{ display: 'flex', minWidth: 60 }}>
        <IconButton>
          <MoreHoriz />
        </IconButton>
      </Box>,
    ],
  },
};

export const PropertiesDeatils: Story = {
  args: {
    leftSlot: [
      <Box
        key='left-1'
        sx={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          alignContent: 'center',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <StatusBadge text='保有中' />
        <Typography key='left-1' variant='body_md_bold'>
          Page Title
        </Typography>
        <Button>基本情報</Button>
      </Box>,
    ],
    rightSlot: [
      <Search expand={true} isExpanded={false} key='right-0' color='white' />,
      <Box key='right-1' sx={{ display: 'flex', minWidth: 85 }}>
        <Button variant='contained'>書類アップロード</Button>
      </Box>,
      <Box key='right-2' sx={{ display: 'flex', minWidth: 60 }}>
        <IconButton>
          <MoreHoriz />
        </IconButton>
      </Box>,
    ],
  },
};

export const PropertiesSearch: Story = {
  args: {
    sx: {
      backgroundColor: (theme) => theme.palette.blueGrey['500'],
      color: (theme) => theme.palette.common.white,
    },
    leftSlot: [
      <Typography key='left-1' variant='body_md_bold'>
        Page Title
      </Typography>,
    ],
    centerSlot: [
      <Box key='center-1' sx={{ width: '100%', maxWidth: 400 }}>
        <Search
          key='center-1'
          sx={{ width: '100%' }}
          defaultValue='東京都新宿区　映画館'
          placeholder='入力してください'
          color='white'
        />
      </Box>,
    ],
    rightSlot: [
      <Box key='right-2' sx={{ display: 'flex', minWidth: 60 }}>
        <IconButton color='inherit'>
          <Close />
        </IconButton>
      </Box>,
    ],
  },
};
