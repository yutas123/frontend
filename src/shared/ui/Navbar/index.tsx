import { AppBar, type AppBarProps, Box, Toolbar } from '@mui/material';
import Link from 'next/link';
import type React from 'react';

const APP_BAR_HEIGHT = 40;

export interface NavbarProps extends AppBarProps {
  logo: React.ReactNode;
  navbarItem: React.ReactNode[];
  toolbar: React.ReactNode[];
}

export const Navbar: React.FC<NavbarProps> = (props) => {
  const { logo, navbarItem, toolbar, ...appBarProps } = props;
  return (
    <AppBar
      position='fixed'
      elevation={0}
      {...appBarProps}
      sx={{
        backgroundColor: 'secondary.main',
        px: (theme) => theme.spacing(3),
        minHeight: APP_BAR_HEIGHT,
        minWidth: (theme) => `${theme.breakpoints.values.max}px`,
        left: 0,
        right: 'auto',
      }}
    >
      <Toolbar
        disableGutters
        sx={(theme) => ({
          [theme.breakpoints.up('xs')]: {
            minHeight: APP_BAR_HEIGHT,
            height: APP_BAR_HEIGHT,
          },
        })}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Link href='/'>{logo}</Link>
        </Box>

        <Box sx={{ pl: 2 }}>{navbarItem}</Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: (theme) => theme.spacing(2.625) }}>{toolbar}</Box>
      </Toolbar>
    </AppBar>
  );
};
