import { NavigateNext as NavigateNextIcon } from '@mui/icons-material';
import {
  Box,
  boxClasses,
  Pagination as MuiPagination,
  PaginationItem as MuiPaginationItem,
  type PaginationProps,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet as paginationComponentSet } from '@/shared/storybook/constants/pagination';
import type { PaginationItemExtraProps } from '@/shared/storybook/constants/paginationItem';

const meta: Meta<typeof MuiPagination> = {
  title: 'MUI/Pagination',
  component: MuiPagination,
  parameters: {
    ...createMuiParameters('pagination'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
type PaginationItemStory = StoryObj<Meta<PaginationItemExtraProps>>;

const PaginationItemComponent: React.FC<PaginationItemExtraProps> = (props) => {
  const { icon, ...otherProps } = props;

  if (icon) {
    return (
      <MuiPaginationItem {...otherProps} type='next'>
        <NavigateNextIcon />
      </MuiPaginationItem>
    );
  }

  return <MuiPaginationItem {...otherProps} />;
};

const PaginationItemTemplate: PaginationItemStory['render'] = (args) => (
  <ComponentSetTable componentSet={paginationComponentSet} RenderComponent={PaginationItemComponent} args={args} />
);

export const PaginationItem: PaginationItemStory = {
  args: {
    type: 'page',
    page: 1,
  },
  render: PaginationItemTemplate,
};

const PaginationWrapper: React.FC<PaginationProps> = (props) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <MuiPagination {...props} />
    </Box>
  );
};

const PaginationTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={paginationComponentSet}
    RenderComponent={PaginationWrapper}
    args={args}
    sx={{
      [`& > .${boxClasses.root}`]: {
        minWidth: '470px',
      },
    }}
  />
);

export const Pagination: Story = {
  args: {
    count: 7,
    page: 1,
  },
  render: PaginationTemplate,
};
