'use client';

import { Login, Logout, Menu as MenuIcon, Person } from '@mui/icons-material';
import { CircularProgress, IconButton, Menu, MenuItem } from '@mui/material';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';

const MenuButton = () => {
  const router = useRouter();
  const { user, isAuthenticated, login, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const isLoading = useAuthStore((state) => state.isLoading);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogin = async () => {
    await login();
    handleClose();
    router.push('/propertys');
  };

  const handleLogout = () => {
    handleClose();
    logout();
  };

  return (
    <>
      <IconButton key='menu' sx={{ color: 'common.white' }} onClick={handleClick}>
        <MenuIcon />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock={true}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        sx={{
          mt: 0.5,
          '& .MuiPaper-root': {
            minWidth: 120,
          },
        }}
      >
        {isAuthenticated ? (
          [
            <MenuItem key='profile' onClick={handleClose}>
              <Person sx={{ mr: 1 }} />
              {user?.name || 'Profile'}
            </MenuItem>,
            <MenuItem key='logout' onClick={handleLogout}>
              <Logout sx={{ mr: 1 }} />
              ログアウト
            </MenuItem>,
          ]
        ) : (
          <MenuItem onClick={handleLogin} disabled={isLoading}>
            {isLoading ? <CircularProgress size={20} sx={{ mr: 1 }} /> : <Login sx={{ mr: 1 }} />}
            ログイン
          </MenuItem>
        )}
      </Menu>
    </>
  );
};

export default MenuButton;
