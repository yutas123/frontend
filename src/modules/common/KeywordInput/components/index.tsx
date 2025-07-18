import { Box, Chip, chipClasses, inputBaseClasses, Stack, TextField } from '@mui/material';
import type React from 'react';
import { useState } from 'react';

export interface KeywordInputProps {
  keywords: string[];
  onAddKeyword: (keyword: string) => void;
  onRemoveKeyword: (keyword: string) => void;
  placeholder?: string;
  disabled?: boolean;
  sx?: object;
  size?: 'small' | 'medium';
  fullWidth?: boolean;
}

const KeywordInput: React.FC<KeywordInputProps> = ({
  keywords,
  onAddKeyword,
  onRemoveKeyword,
  placeholder = '単語を入力してください',
  disabled = false,
  sx,
  size = 'small',
  fullWidth = true,
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddKeyword = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue && !keywords.includes(trimmedValue)) {
      onAddKeyword(trimmedValue);
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddKeyword();
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    onRemoveKeyword(keyword);
  };

  return (
    <Box sx={sx}>
      <TextField
        placeholder={placeholder}
        variant='outlined'
        size={size}
        fullWidth={fullWidth}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={disabled}
        sx={{
          mb: 2,
          [`& .${inputBaseClasses.root}`]: {
            backgroundColor: (theme) => theme.palette.secondaryBlueGray['100'],
          },
        }}
      />
      <Stack direction='row' flexWrap='wrap' gap={1}>
        {keywords.map((keyword) => (
          <Chip
            key={keyword}
            label={keyword}
            variant='outlined'
            color='primary'
            onDelete={disabled ? undefined : () => handleRemoveKeyword(keyword)}
            size='small'
            sx={{
              backgroundColor: (theme) => theme.palette.common.white,
              [`& .${chipClasses.deleteIcon}`]: {
                fill: (theme) => theme.palette.primary.main,
              },
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default KeywordInput;
