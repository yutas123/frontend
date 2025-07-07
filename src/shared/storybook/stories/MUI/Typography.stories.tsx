import { Typography as TypographyComponent } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet } from '@/shared/storybook/constants/typography';

const meta: Meta<typeof TypographyComponent> = {
  title: 'MUI/Typography',
  component: TypographyComponent,
  parameters: {
    ...createMuiParameters('typography'),
  },
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Typography: Story = {
  args: {
    children: 'Typography',
  },
  render: (args) => <ComponentSetTable componentSet={componentSet} RenderComponent={TypographyComponent} args={args} />,
};
