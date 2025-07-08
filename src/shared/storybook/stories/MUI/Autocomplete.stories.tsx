import { Chip, Autocomplete as MuiAutocomplete, type SxProps, TextField, type Theme } from '@mui/material';
import type { AutocompleteRenderGetTagProps, AutocompleteRenderInputParams } from '@mui/material/Autocomplete';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import {
  componentSet as autocompleteComponentSet,
  type DefaultOpenType,
  type MultipleType,
  options,
  type Value,
} from '@/shared/storybook/constants/autocomplete';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiAutocomplete> = {
  title: 'MUI/Autocomplete',
  component: MuiAutocomplete,
  // globals: {
  //   viewport: { value: 'desktop', isRotated: false },
  // },
  parameters: {
    ...createMuiParameters('autocomplete'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

interface AutocompleteWrapperProps {
  defaultOpen?: DefaultOpenType;
  value: Value | Value[] | null;
  multiple: MultipleType;
  options: Value[];
  getOptionLabel: (option: Value) => string;
  renderTags: (values: Value[], getTagProps: AutocompleteRenderGetTagProps) => React.ReactNode;
  renderInput: (params: AutocompleteRenderInputParams) => React.ReactNode;
  sx?: SxProps<Theme>;
}

const AutocompleteWrapper = (props: AutocompleteWrapperProps) => {
  const { defaultOpen, value: defaultValue, ...otherProps } = props;
  const [open, setOpen] = useState<DefaultOpenType>(defaultOpen || false);
  const [value, setValue] = useState<Value | Value[] | null>(defaultValue || null);

  return (
    <MuiAutocomplete
      {...otherProps}
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      value={value}
      onChange={(_event, newValue) => {
        setValue(newValue as Value | Value[] | null);
      }}
    />
  );
};

export const Autocomplete: Story = {
  args: {
    options: options,
    getOptionLabel: (option: unknown) => (option as Value).label,
    renderTags: (values: unknown[], getTagProps: AutocompleteRenderGetTagProps) =>
      (values as Value[]).map((option: Value, index: number) => {
        const { key, ...tagProps } = getTagProps({ index });
        return <Chip key={key} variant='filled' label={option.label} size='small' {...tagProps} />;
      }),
    renderInput: (params: AutocompleteRenderInputParams) => (
      <TextField {...params} label='Option' variant='outlined' placeholder='Option1' />
    ),
    sx: {
      width: 300,
      '&.Mui-expanded': {
        height: 180,
      },
    },
  },
  render: (args) => (
    <ComponentSetTable componentSet={autocompleteComponentSet} RenderComponent={AutocompleteWrapper} args={args} />
  ),
};
