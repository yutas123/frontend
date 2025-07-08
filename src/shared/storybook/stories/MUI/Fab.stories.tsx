import { Add as AddIcon } from '@mui/icons-material';
import { Fab as MuiFab } from '@mui/material';
import type { FabProps } from '@mui/material/Fab';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type React from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { fabComponentSet } from '@/shared/storybook/constants/fab';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiFab> = {
  title: 'MUI/Fab',
  component: MuiFab,
  parameters: {
    ...createMuiParameters('fab'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

interface FabWrapperProps extends FabProps {
  icon?: boolean;
}
const FabWrapper: React.FC<FabWrapperProps> = (props) => {
  const { variant, icon, ...otherProps } = props;
  const children = props.variant === 'extended' ? props.children : null;
  return (
    <MuiFab variant={variant} {...otherProps}>
      {children}
      {!(props.variant === 'extended' && !icon) && <AddIcon />}
    </MuiFab>
  );
};

const Template: Story['render'] = (args) => (
  <ComponentSetTable componentSet={fabComponentSet} RenderComponent={FabWrapper} args={args} />
);

export const Fab: Story = {
  render: Template,
  args: {
    children: 'FAB',
  },
};
