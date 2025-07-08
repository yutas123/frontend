import { Typography, type TypographyProps } from '@mui/material';
import type React from 'react';

export interface TitleProps extends Omit<TypographyProps, 'variant'> {
  text: string;
}

export const Title: React.FC<TitleProps> = ({ text, ...props }) => {
  return (
    <Typography
      {...props}
      variant='h4'
      sx={{
        fontWeight: 600,
        color: 'text.primary',
        lineHeight: 1.2,
        ...props.sx,
      }}
    >
      {text}
    </Typography>
  );
};
