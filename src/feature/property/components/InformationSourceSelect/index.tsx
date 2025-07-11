'use client';

import { FormControl, MenuItem, Select, type SelectChangeEvent } from '@mui/material';

interface InformationSourceSelectProps {
  value: string;
  onChange: (newValue: string) => void;
  options: string[];
}

export function InformationSourceSelect({ value, onChange, options }: InformationSourceSelectProps) {
  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value);
  };

  return (
    <FormControl size="small" sx={{ minWidth: 130 }}>
      <Select
        value={value}
        onChange={handleChange}
        displayEmpty
        variant="standard"
        sx={{ 
          '& .MuiSelect-select': { 
            py: 0.5,
            fontSize: '0.875rem',
            border: 'none',
            '&:focus': {
              backgroundColor: 'transparent',
            }
          },
          '& .MuiInput-underline:before': {
            display: 'none',
          },
          '& .MuiInput-underline:after': {
            display: 'none',
          },
          '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
            display: 'none',
          }
        }}
      >
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option || '（未設定）'}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}