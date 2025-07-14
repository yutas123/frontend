import { Chip, type ChipProps } from '@mui/material';
import { amber, blue, grey } from '@mui/material/colors';
import type React from 'react';

export type StatusBadgeSize = 'small' | 'medium';

export type StatusBadgeColor = 'default' | 'blue' | 'grey';

export interface StatusBadgeProps extends Omit<ChipProps, 'color' | 'size'> {
  text?: string;
  size?: StatusBadgeSize;
  color?: StatusBadgeColor;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  text = '',
  size = 'medium',
  color = 'default',
  ...props
}) => {
  const colorMap = {
    default: amber[100],
    blue: blue[100],
    grey: grey[300],
  };

  return (
    <Chip
      {...props}
      variant='outlined'
      label={text}
      size={size}
      sx={{
        border: 'none',
        borderRadius: '4px',
        backgroundColor: colorMap[color],
      }}
    />
  );
};
