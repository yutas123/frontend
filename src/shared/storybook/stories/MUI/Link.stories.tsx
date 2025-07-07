import { Link as MuiLink } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet } from '@/shared/storybook/constants/link';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiLink> = {
  title: 'MUI/Link',
  component: MuiLink,
  parameters: {
    ...createMuiParameters('link'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const LinkTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiLink} args={args} />
);

export const Link: Story = {
  args: {
    children: 'Link',
  },
  render: LinkTemplate,
};
