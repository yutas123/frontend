import { Button, Tooltip as MuiTooltip, type TooltipProps } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { customTooltipComponentSet } from '@/shared/storybook/constants/tooltip';

const meta: Meta<typeof MuiTooltip> = {
  title: 'MUI/Tooltip',
  component: MuiTooltip,
  parameters: {
    ...createMuiParameters('tooltip'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const TooltipItem: React.FC<TooltipProps> = ({ title = 'テキスト', ...props }) => (
  <MuiTooltip title={title} {...props} open={true}>
    <Button>{props.placement ?? 'undefined'}</Button>
  </MuiTooltip>
);

const TooltipTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={customTooltipComponentSet} RenderComponent={TooltipItem} args={args} />
);

export const Tooltip: Story = {
  render: TooltipTemplate,
};
