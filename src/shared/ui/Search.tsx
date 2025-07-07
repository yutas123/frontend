import { Search as SearchIcon } from '@mui/icons-material';
import { InputAdornment, TextField, type TextFieldProps } from '@mui/material';
import type React from 'react';

export interface SearchProps extends Omit<TextFieldProps, 'variant'> {
  onSearch?: (value: string) => void;
  searchValue?: string;
}

export const Search: React.FC<SearchProps> = ({ onSearch, searchValue, placeholder = 'Search', ...props }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    onSearch?.(value);
    props.onChange?.(event);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onSearch?.(searchValue || '');
    }
    props.onKeyPress?.(event);
  };

  return (
    <TextField
      {...props}
      value={searchValue}
      onChange={handleChange}
      onKeyPress={handleKeyPress}
      placeholder={placeholder}
      variant='outlined'
      size='small'
      InputProps={{
        startAdornment: (
          <InputAdornment position='start'>
            <SearchIcon sx={{ color: 'text.secondary' }} />
          </InputAdornment>
        ),
        ...props.InputProps,
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          color: 'text.primary',
          backgroundColor: 'grey.100',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent',
            borderRadius: '6px',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.main',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.main',
          },
        },
        ...props.sx,
      }}
    />
  );
};
