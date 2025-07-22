import { Search as SearchIcon } from '@mui/icons-material';
import { Box, IconButton, InputBase, Paper, type PaperProps } from '@mui/material';
import type React from 'react';
import { useRef, useState } from 'react';
import useAnimateRef from '@/shared/utils/hooks/useAnimateRef/useAnimateRef';
import { useOnClickOutside } from '@/shared/utils/hooks/useOnClickOutside';

export interface SearchProps extends Omit<PaperProps, 'component'> {
  color?: 'default' | 'white';
  onSearch?: (value: string) => void;
  searchValue?: string;
  expand?: boolean;
  isExpanded?: boolean;
  placeholder?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  showIcon?: boolean;
}

export const Search: React.FC<SearchProps> = ({
  onSearch,
  searchValue,
  placeholder = '入力してください',
  expand = false,
  isExpanded = true,
  color = 'default',
  showIcon = true,
  ...props
}) => {
  const [isItemExpanded, setIsItemExpanded] = useState(isExpanded);
  const [inputValue, setInputValue] = useState(searchValue || '');
  const animateRef = useAnimateRef({ expanded: isItemExpanded });
  const containerRef = useRef<HTMLFormElement>(null);

  useOnClickOutside([containerRef as React.RefObject<HTMLElement>], () => {
    if (expand && isItemExpanded && !inputValue) setIsItemExpanded(false);
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSearch();
      return;
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSearch();
  };

  const handleSearch = () => {
    if (inputValue) {
      onSearch?.(inputValue);
      return;
    }
    if (expand) {
      const newExpanded = !isItemExpanded;
      setIsItemExpanded(newExpanded);
    }
  };

  const className = () => {
    if (expand) {
      return `search-field ${expand && isItemExpanded ? 'is-expanded' : ''} ${props.className || ''}`;
    }
    return `search-field ${props.className || ''}`;
  };

  const handleIconClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('handleIconClick');

    if (inputValue) {
      onSearch?.(inputValue);
    } else {
      if (expand) {
        const newExpanded = !isItemExpanded;
        setIsItemExpanded(newExpanded);
      }
    }
  };

  return (
    <Paper
      ref={containerRef}
      component='form'
      onSubmit={handleSubmit}
      className={className()}
      elevation={0}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        backgroundColor: (theme) =>
          color === 'white' ? theme.palette.common.white : theme.palette.secondaryBlueGray['100'],
        color: (theme) => theme.palette.secondaryBlueGray['600'],
        borderRadius: 1,
        height: 36,
        overflow: 'hidden',
        transition: (theme) =>
          theme.transitions.create(['width'], {
            duration: 300,
            easing: theme.transitions.easing.easeInOut,
          }),
        border: (theme) => `1px solid ${theme.palette.border.enabled}`,
        borderColor: (theme) => (color === 'white' ? theme.palette.border.enabled : 'transparent'),
        '&:hover': {
          border: (theme) => `1px solid ${theme.palette.border.hover}`,
        },
        '&:focus-within': {
          border: (theme) => `1px solid ${theme.palette.border.hover}`,
        },
        ...props.sx,
      }}
    >
      <Box
        ref={expand ? animateRef : undefined}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          flexGrow: 1,
        }}
      >
        <InputBase
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          placeholder={placeholder}
          sx={{
            flex: expand ? (isItemExpanded ? 1 : 0) : 1,
            width: expand ? (isItemExpanded ? 'auto' : 0) : 'auto',
            opacity: expand ? (isItemExpanded ? 1 : 0) : 1,
            transition: (theme) =>
              theme.transitions.create(['width', 'opacity'], {
                duration: 300,
                easing: theme.transitions.easing.easeInOut,
              }),
            p: expand ? (isItemExpanded ? 1 : 0) : 1,
            pr: 0,
            '& input': {
              padding: 0,
              fontSize: (theme) => theme.typography.body_sm_regular,
            },
          }}
          inputProps={{
            'aria-label': 'search',
            id: 'search-input',
            name: 'search',
            ...props.inputProps,
          }}
        />
      </Box>
      {showIcon && (
        <IconButton
          type='button'
          onClick={handleIconClick}
          sx={{
            width: 36,
            height: 36,
            color: (theme) => theme.palette.secondaryBlueGray['600'],
          }}
          aria-label='search'
        >
          <SearchIcon sx={{ color: '#666', fontSize: '18px' }} />
        </IconButton>
      )}
    </Paper>
  );
};
