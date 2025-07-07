import { ArrowDropDown, Language, Notifications } from '@mui/icons-material';
import { AppBar, Badge, Box, Button, IconButton, Toolbar } from '@mui/material';
import type React from 'react';
import LoginAvatar from '@/modules/auth/components/LoginAvatar';
import { NavbarButton } from '@/shared/ui/Navbar/Button';

const APP_BAR_HEIGHT = 40;

export interface NavbarItem {
  title: string;
  icon: React.ReactNode;
  active: boolean;
  link: string;
}

export interface NavbarProps {
  navbarItem: NavbarItem[];
}

export const Navbar: React.FC<NavbarProps> = ({ navbarItem }) => {
  return (
    <AppBar
      position='static'
      elevation={0}
      sx={{
        backgroundColor: 'secondary.main',
        padding: '0 24px',
        minHeight: APP_BAR_HEIGHT,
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
        <Box
          sx={{
            backgroundColor: '#EBEBEB',
            height: 24,
            width: 69,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        ></Box>

        <Box sx={{ pl: 2 }}>
          {navbarItem.map((item) => (
            <NavbarButton key={item.title} icon={item.icon} active={item.active} link={item.link}>
              {item.title}
            </NavbarButton>
          ))}
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: 2 }}>
          <Button
            startIcon={<Language />}
            endIcon={<ArrowDropDown />}
            sx={{
              color: 'common.white',
              textTransform: 'none',
              '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
            }}
          >
            {'Language'}
          </Button>
          <IconButton sx={{ color: 'common.white' }}>
            <Badge
              color='primary'
              variant='dot'
              sx={{
                '& .MuiBadge-dot': {
                  top: 3,
                  right: 3,
                },
              }}
            >
              <Notifications />
            </Badge>
          </IconButton>
          <LoginAvatar />
        </Box>
      </Toolbar>
    </AppBar>
  );
};
