import { Star as StarIcon } from '@mui/icons-material';
import { type BadgeProps, Badge as MuiBadge } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet } from '@/shared/storybook/constants/badge';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiBadge> = {
  title: 'MUI/Badge',
  component: MuiBadge,
  parameters: {
    ...createMuiParameters('badge'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const BadgeTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiBadge} args={args} />
);

export const Badge: Story = {
  args: {
    badgeContent: 1,
  },
  render: BadgeTemplate,
};

const BadgeWithInstanceItem: React.FC<BadgeProps> = (props) => (
  <MuiBadge {...props}>
    <StarIcon />
  </MuiBadge>
);

const BadgeWithInstanceTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={BadgeWithInstanceItem} args={args} />
);

export const BadgeWithInstance: Story = {
  args: {
    badgeContent: 1,
  },
  render: BadgeWithInstanceTemplate,
};
