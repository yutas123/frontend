import { Star as StarIcon } from '@mui/icons-material';
import { Icon as MuiIcon } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet } from '@/shared/storybook/constants/icon';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiIcon> = {
  title: 'MUI/Icon',
  component: MuiIcon,
  parameters: {
    ...createMuiParameters('icon'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const IconComponent = (
  props: React.ComponentProps<typeof MuiIcon> & {
    iconType: 'svg' | 'font';
    fontSize?: React.ComponentProps<typeof MuiIcon>['fontSize'];
  }
) => {
  const { iconType, fontSize, ...iconProps } = props;

  if (iconType === 'svg') {
    return (
      <MuiIcon {...iconProps} fontSize={fontSize}>
        <StarIcon fontSize={fontSize} />
      </MuiIcon>
    );
  } else {
    return (
      <MuiIcon {...iconProps} fontSize={fontSize}>
        house
      </MuiIcon>
    );
  }
};

const IconTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={IconComponent} args={args} />
);

export const Icon: Story = {
  args: { fontSize: 'medium' },
  render: IconTemplate,
};
