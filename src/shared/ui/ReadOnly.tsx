import { inputBaseClasses, TextField } from '@mui/material';

export type ReadOnlyProps = {
  label: string;
  value: string;
};

const ReadOnly = (props: ReadOnlyProps) => {
  const { label, value } = props;
  return (
    <TextField
      value={value}
      disabled
      label={label}
      variant='standard'
      size='small'
      sx={{
        [`& .${inputBaseClasses.root}`]: {
          px: (theme) => theme.spacing(2),
          py: (theme) => theme.spacing(0.5),
          fontSize: '0.875rem',
          fontWeight: 400,
          lineHeight: '1.75rem',
          '&::before': {
            display: 'none',
          },
          '&::after': {
            display: 'none',
          },
        },
        [`& .${inputBaseClasses.input}`]: {
          p: 0,
        },
      }}
    />
  );
};

export default ReadOnly;
