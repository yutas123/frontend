import { Box, type BoxProps } from '@mui/material';
import type React from 'react';

export interface TitleProps extends BoxProps {
  leftSlot?: React.ReactNode[];
  centerSlot?: React.ReactNode[];
  rightSlot?: React.ReactNode[];
}

export const Title: React.FC<TitleProps> = ({ leftSlot = [], centerSlot = [], rightSlot = [], ...props }) => {
  return (
    <Box
      {...props}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: '52px',
        width: '100%',
        backgroundColor: (theme) => theme.palette.secondaryBlueGray['50'],
        py: (theme) => theme.spacing(1),
        px: (theme) => theme.spacing(3),
        ...props.sx,
      }}
    >
      <Box
        key='left-slot'
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flexGrow: 0,
          maxHeight: '36px',
        }}
      >
        {leftSlot}
      </Box>
      <Box
        key='center-slot'
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flex: '1 1 auto',
          gap: 1,
          maxHeight: '36px',
        }}
      >
        {centerSlot}
      </Box>
      <Box
        key='right-slot'
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flexGrow: 0,
          maxHeight: '36px',
        }}
      >
        {rightSlot}
      </Box>
    </Box>
  );
};
