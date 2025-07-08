import { Menu as MuiMenu, MenuItem as MuiMenuItem, MenuList as MuiMenuList, Paper } from '@mui/material';
import type { MenuItemProps } from '@mui/material/MenuItem';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet, menuComponentSet, menuListComponentSet } from '@/shared/storybook/constants/menu';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiMenu> = {
  title: 'MUI/Menu',
  component: MuiMenu,
  parameters: {
    ...createMuiParameters('menu'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

type MenuItemWrapperProps = {
  dense: MenuItemProps['dense'];
  disabled: MenuItemProps['disabled'];
  selected: MenuItemProps['selected'];
  disableGutters: MenuItemProps['disableGutters'];
};

const MenuItemWrapper = (props: MenuItemWrapperProps) => {
  const { dense, disabled, selected, disableGutters } = props;

  return (
    <MuiMenuList>
      <MuiMenuItem dense={dense} disabled={disabled} selected={selected} disableGutters={disableGutters}>
        Menu Item
      </MuiMenuItem>
    </MuiMenuList>
  );
};

const MenuItemTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MenuItemWrapper} args={args} />
);

export const MenuItem: Story = {
  render: MenuItemTemplate,
};

type MenuListWrapperProps = {
  disableGutters: MenuItemProps['disableGutters'];
  dense: MenuItemProps['dense'];
  autoWidth: boolean;
};

const MenuListWrapper = (props: MenuListWrapperProps) => {
  const { disableGutters, dense, autoWidth } = props;

  return (
    <MuiMenuList
      sx={{
        ...(autoWidth && {
          width: 'auto',
          minWidth: 0,
        }),
      }}
    >
      <MuiMenuItem dense={dense} disableGutters={disableGutters}>
        Menu Item
      </MuiMenuItem>
      <MuiMenuItem dense={dense} disableGutters={disableGutters}>
        Menu Item
      </MuiMenuItem>
      <MuiMenuItem dense={dense} disableGutters={disableGutters}>
        Menu Item
      </MuiMenuItem>
    </MuiMenuList>
  );
};

const MenuListTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={menuListComponentSet} RenderComponent={MenuListWrapper} args={args} />
);

export const MenuList: Story = {
  render: MenuListTemplate,
};

type MenuWrapperProps = {
  maxHeigth: boolean;
  autoWidth: boolean;
};

const MenuWrapper = (props: MenuWrapperProps) => {
  const { maxHeigth, autoWidth } = props;
  const itemsCount = maxHeigth ? 5 : 3;
  return (
    <Paper
      sx={{
        width: autoWidth ? 'auto' : 200,
      }}
    >
      <MuiMenuList
        sx={{
          width: autoWidth ? 'auto' : undefined,
          maxHeight: maxHeigth ? 180 : undefined,
          overflow: 'auto',
        }}
      >
        {Array.from({ length: itemsCount }).map((_, index) => (
          <MuiMenuItem key={index}>Menu Item</MuiMenuItem>
        ))}
      </MuiMenuList>
    </Paper>
  );
};

const MenuTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={menuComponentSet} RenderComponent={MenuWrapper} args={args} />
);

export const Menu: Story = {
  render: MenuTemplate,
};
