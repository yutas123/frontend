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
        ...props.sx,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flex: '0 0 auto',
        }}
      >
        {leftSlot}
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flex: '1 1 auto',
          gap: 1,
        }}
      >
        {centerSlot}
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flex: '0 0 auto',
        }}
      >
        {rightSlot}
      </Box>
    </Box>
  );
};
