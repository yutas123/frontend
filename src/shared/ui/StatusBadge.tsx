import { Check } from '@mui/icons-material';
import { Chip, type ChipProps } from '@mui/material';
import type React from 'react';

export type StatusBadgeSize = 'small' | 'medium';

export interface StatusBadgeProps extends Omit<ChipProps, 'color' | 'size'> {
  showIcon?: boolean;
  text?: string;
  size?: StatusBadgeSize;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  showIcon = true,
  text = 'Badge',
  size = 'medium',
  ...props
}) => {
  return (
    <Chip
      {...props}
      variant='outlined'
      label={text}
      icon={showIcon ? <Check fontSize={size === 'small' ? 'small' : 'medium'} /> : undefined}
      size={size}
      sx={{
        border: 'none',
        borderRadius: 0,
        backgroundColor: 'transparent',
        gap: '4px',
      }}
    />
  );
};
