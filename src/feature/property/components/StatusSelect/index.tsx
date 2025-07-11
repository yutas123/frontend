'use client';

import { Chip, FormControl, MenuItem, Select, type SelectChangeEvent } from '@mui/material';
import type { Property } from '../../types/property';

interface StatusSelectProps {
  value: Property['status'];
  onChange: (newValue: Property['status']) => void;
  options: Property['status'][];
}

const statusMap: Record<
  Property['status'],
  { label: string; color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' }
> = {
  pending: { label: '保有中', color: 'info' },
  reviewing: { label: '検討中', color: 'warning' },
  approved: { label: '承認済', color: 'success' },
  rejected: { label: '却下', color: 'error' },
  sold: { label: '売却済', color: 'success' },
};

export function StatusSelect({ value, onChange, options }: StatusSelectProps) {
  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value as Property['status']);
  };

  return (
    <FormControl size="small" sx={{ minWidth: 110 }}>
      <Select
        value={value}
        onChange={handleChange}
        variant="standard"
        renderValue={(selected) => {
          const statusInfo = statusMap[selected];
          return (
            <Chip 
              label={statusInfo.label} 
              color={statusInfo.color} 
              size="small" 
              variant="outlined"
            />
          );
        }}
        sx={{ 
          '& .MuiSelect-select': { 
            py: 0.5,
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
        {options.map((option) => {
          const statusInfo = statusMap[option];
          return (
            <MenuItem key={option} value={option}>
              <Chip 
                label={statusInfo.label} 
                color={statusInfo.color} 
                size="small" 
                variant="outlined"
              />
            </MenuItem>
          );
        })}
      </Select>
    </FormControl>
  );
}