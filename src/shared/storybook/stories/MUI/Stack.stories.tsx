import { Stack as MuiStack } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet, type StackComponentProps } from '@/shared/storybook/constants/stack';

const meta: Meta<typeof MuiStack> = {
  title: 'MUI/Stack',
  component: MuiStack,
  parameters: {
    ...createMuiParameters('stack'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const StackComponent = (props: StackComponentProps) => {
  const { instances, ...stackProps } = props;

  return (
    <MuiStack {...stackProps}>
      {Array.from({ length: instances }, (_, index) => (
        <InstanceSlot key={index} sx={{ minWidth: 125 }} />
      ))}
    </MuiStack>
  );
};

export const Stack: Story = {
  render: () => <ComponentSetTable componentSet={componentSet} RenderComponent={StackComponent} />,
};
