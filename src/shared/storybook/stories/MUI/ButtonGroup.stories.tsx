import { Button, type ButtonGroupProps, ButtonGroup as MuiButtonGroup } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet, labelOptions } from '@/shared/storybook/constants/buttonGroup';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiButtonGroup> = {
  title: 'MUI/ButtonGroup',
  component: MuiButtonGroup,
  parameters: {
    ...createMuiParameters('buttonGroup'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const InteractiveButtonGroup: React.FC<ButtonGroupProps> = (props) => {
  const [selectedValue, setSelectedValue] = useState<string>('');

  const handleButtonClick = (value: string) => setSelectedValue(value);

  return (
    <MuiButtonGroup {...props}>
      {labelOptions.map((option, index) => (
        <Button
          key={`${option.value}-${index}`}
          variant={selectedValue === option.value ? 'contained' : props.variant || 'outlined'}
          disabled={option.disabled}
          onClick={() => handleButtonClick(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </MuiButtonGroup>
  );
};

export const ButtonGroup: Story = {
  render: (args) => (
    <ComponentSetTable componentSet={componentSet} RenderComponent={InteractiveButtonGroup} args={{ ...args }} />
  ),
};
