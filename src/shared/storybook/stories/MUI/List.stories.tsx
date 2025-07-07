import { Star as StarIcon } from '@mui/icons-material';
import {
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  List as MuiList,
  ListItem as MuiListItem,
  ListSubheader as MuiListSubheader,
  ListItemButton as MuiLListItemButton,
} from '@mui/material';
import type { ListProps } from '@mui/material/List';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type React from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet, type ListItemComponentProps, listComponentSet } from '@/shared/storybook/constants/listItem';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiLListItemButton> = {
  title: 'MUI/List',
  component: MuiLListItemButton,
  parameters: {
    ...createMuiParameters('list'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ListItemComponent: React.FC<ListItemComponentProps> = (props) => {
  const { leftSlot, secondary, rightSlot, divider, dense, disabled, disableGutters } = props;

  return (
    <MuiList dense={dense}>
      <MuiListItem
        secondaryAction={
          rightSlot && (
            <IconButton edge='end'>
              <StarIcon />
            </IconButton>
          )
        }
        disableGutters={disableGutters}
        disablePadding
      >
        <MuiLListItemButton role='button' dense disabled={disabled}>
          {leftSlot && (
            <ListItemIcon>
              <StarIcon />
            </ListItemIcon>
          )}
          <ListItemText primary='List item' secondary={secondary} />
        </MuiLListItemButton>
      </MuiListItem>
      {divider && <Divider />}
    </MuiList>
  );
};

const ListItemTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={ListItemComponent} args={args} />
);

export const ListItem: Story = {
  render: ListItemTemplate,
};

export const ListSubheader: Story = {
  render: () => <MuiListSubheader>Subheader</MuiListSubheader>,
};

const MuiListWrapper: React.FC<ListProps> = (args) => (
  <MuiList {...args}>
    {Array.from({ length: 3 }).map((_, index) => (
      <MuiLListItemButton key={index}>
        <ListItemIcon>
          <StarIcon />
        </ListItemIcon>
        <ListItemText primary='List item' />
      </MuiLListItemButton>
    ))}
  </MuiList>
);

const ListTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={listComponentSet} RenderComponent={MuiListWrapper} args={args} />
);

export const List: Story = {
  render: ListTemplate,
};
