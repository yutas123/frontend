import { Person } from '@mui/icons-material';
import { Button, type ButtonProps } from '@mui/material';
import { useRouter } from 'next/navigation';
import type React from 'react';

export interface NavButtonProps extends Omit<ButtonProps, 'variant' | 'color'> {
  active?: boolean;
  children: React.ReactNode;
  icon?: React.ReactNode;
  link?: string;
}

export const NavbarButton: React.FC<NavButtonProps> = ({
  active = false,
  children,
  icon = <Person />,
  link,
  ...props
}) => {
  const router = useRouter();
  return (
    <Button
      {...props}
      startIcon={icon}
      sx={{
        color: 'common.white',
        padding: '8px 18px 8px 22px',
        borderRadius: '0px',
        backgroundColor: active ? 'primary.main' : 'transparent',
        '&:hover': {
          backgroundColor: active ? 'primary.dark' : 'grey.600',
        },
        '&:active': {
          backgroundColor: active ? 'primary.dark' : 'grey.700',
        },
        '&.Mui-disabled': {
          backgroundColor: 'action.disabledBackground',
          color: 'action.disabled',
        },
      }}
      onClick={() => {
        if (link) {
          router.push(link);
        }
      }}
    >
      {children}
    </Button>
  );
};
