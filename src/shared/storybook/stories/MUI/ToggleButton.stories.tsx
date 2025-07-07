import FormatAlignLeft from '@mui/icons-material/FormatAlignLeft';
import { ToggleButton as MuiToggleButton, ToggleButtonGroup as MuiToggleButtonGroup } from '@mui/material';
import type { ToggleButtonGroupProps } from '@mui/material/ToggleButtonGroup';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { toggleButtonComponentSet, toggleButtonGroupComponentSet } from '@/shared/storybook/constants/toggleButton';

type ToggleButtonGroupItemProps = {
  size: ToggleButtonGroupProps['size'];
  orientation: ToggleButtonGroupProps['orientation'];
  single: boolean;
};

const meta: Meta<typeof MuiToggleButton> = {
  title: 'MUI/ToggleButton',
  component: MuiToggleButton,
  parameters: {
    ...createMuiParameters('toggleButton'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ToggleButtonTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={toggleButtonComponentSet} RenderComponent={MuiToggleButton} args={args} />
);

export const ToggleButton: Story = {
  render: ToggleButtonTemplate,
  args: {
    children: <FormatAlignLeft />,
  },
};

const ToggleButtonGroupItem = (props: ToggleButtonGroupItemProps) => {
  const { size, orientation, single } = props;

  return (
    <MuiToggleButtonGroup size={size} orientation={orientation}>
      {single ? (
        <MuiToggleButton value={'value1'}>
          <FormatAlignLeft />,
        </MuiToggleButton>
      ) : (
        <>
          <MuiToggleButton value={'value1'} selected>
            <FormatAlignLeft />,
          </MuiToggleButton>
          <MuiToggleButton value={'value2'}>
            <FormatAlignLeft />,
          </MuiToggleButton>
          <MuiToggleButton value={'value3'}>
            <FormatAlignLeft />,
          </MuiToggleButton>
          <MuiToggleButton value={'value4'}>
            <FormatAlignLeft />,
          </MuiToggleButton>
        </>
      )}
    </MuiToggleButtonGroup>
  );
};

const ToggleButtonGroupTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={toggleButtonGroupComponentSet} RenderComponent={ToggleButtonGroupItem} args={args} />
);

export const ToggleGroupButton: Story = {
  render: ToggleButtonGroupTemplate,
};
