'use client';

import { Login, Logout } from '@mui/icons-material';
import { CircularProgress, MenuItem } from '@mui/material';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';
import { useAuthStore } from '@/modules/auth/stores';

const AuthMenu = () => {
  const router = useRouter();
  const { user, isAuthenticated, login, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const _open = Boolean(anchorEl);
  const isLoading = useAuthStore((state) => state.isLoading);

  const _handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error('Error logging in:', error);
    } finally {
      handleClose();
      router.push('/properties');
    }
  };

  const handleLogout = () => {
    handleClose();
    logout();
  };

  return isAuthenticated ? (
    <MenuItem onClick={handleLogout}>
      <Logout sx={{ mr: 1 }} />
      ログアウト
    </MenuItem>
  ) : (
    <MenuItem onClick={handleLogin} disabled={isLoading}>
      {isLoading ? <CircularProgress size={20} sx={{ mr: 1 }} /> : <Login sx={{ mr: 1 }} />}
      ログイン
    </MenuItem>
  );
};

export default AuthMenu;
