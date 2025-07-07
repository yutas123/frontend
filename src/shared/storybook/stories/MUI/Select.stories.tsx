import {
  boxClasses,
  FormControl as MuiFormControl,
  InputLabel as MuiInputLabel,
  MenuItem as MuiMenuItem,
  Select as MuiSelect,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet, type SelectItemProps } from '@/shared/storybook/constants/select';

const meta: Meta<typeof MuiSelect> = {
  title: 'MUI/Select',
  component: MuiSelect,
  parameters: {
    ...createMuiParameters('select'),
  },
};

export default meta;
type Story = StoryObj<typeof MuiSelect>;

const SelectItem: React.FC<SelectItemProps> = (props) => {
  const { size, hasValue, disabled, error, variant } = props;
  const [open, setOpen] = useState(false);
  return (
    <>
      <MuiFormControl size={size} variant={variant} disabled={disabled} error={error}>
        <MuiInputLabel id='select-label'>Label</MuiInputLabel>
        <MuiSelect
          labelId='select-label'
          id='select-demo'
          value={hasValue ? 'value1' : ''}
          label='Label'
          autoFocus={false}
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
        >
          <MuiMenuItem value={'value1'}>value1</MuiMenuItem>
          <MuiMenuItem value={'value2'}>value2</MuiMenuItem>
          <MuiMenuItem value={'value3'}>value3</MuiMenuItem>
        </MuiSelect>
      </MuiFormControl>
    </>
  );
};

const selectTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={componentSet}
    RenderComponent={SelectItem}
    args={args}
    sx={{
      [`& > .${boxClasses.root}`]: {
        minWidth: 220,
      },
    }}
  />
);

export const Select: Story = {
  render: selectTemplate,
};
