import type { CheckboxProps } from '@mui/material';
import { Checkbox as MuiCheckbox } from '@mui/material';

const Checkbox = (props: CheckboxProps) => {
  return (
    <MuiCheckbox
      {...props}
      color='primary'
      sx={(theme) => ({
        color: theme.palette.common.white,
        '&.Mui-checked': {
          color: theme.palette.primary.main,
        },
      })}
    />
  );
};

export default Checkbox;
