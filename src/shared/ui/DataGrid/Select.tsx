import { Select as MuiSelect, type SelectProps, selectClasses } from '@mui/material';
import { useMemo } from 'react';

const Select = (props: SelectProps) => {
  //   const isAmberClass = props.className?.includes('is-amber');
  const isAmberClass = useMemo(() => props.className?.includes('is-amber'), [props.className]);
  const isBlueClass = useMemo(() => props.className?.includes('is-blue'), [props.className]);
  const isGreyClass = useMemo(() => props.className?.includes('is-grey'), [props.className]);
  return (
    <MuiSelect
      displayEmpty
      variant='outlined'
      sx={{
        [`& .${selectClasses.select}`]: {
          padding: '4px 12px',
          fontSize: '14px',
          ...(isAmberClass && {
            backgroundColor: (theme) => theme.palette.amber['50'],
          }),
          ...(isBlueClass && {
            backgroundColor: (theme) => theme.palette.blue['50'],
          }),
          ...(isGreyClass && {
            backgroundColor: (theme) => theme.palette.grey['100'],
          }),
        },
      }}
      {...props}
    />
  );
};

export default Select;
