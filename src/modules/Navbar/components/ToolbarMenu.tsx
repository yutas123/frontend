'use client';

import { Menu as MenuIcon } from '@mui/icons-material';
import { Divider, IconButton, Menu, MenuItem, paperClasses } from '@mui/material';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';
import AuthMenu from '@/modules/auth/components/AuthMenu';
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';

const ToolbarMenu = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNavigate = (path: string) => {
    handleClose();
    router.push(path);
  };

  return (
    <>
      <IconButton key='toolbar-menu' sx={{ color: 'common.white' }} onClick={handleClick}>
        <MenuIcon />
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock={true}
        elevation={8}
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
          [`& .${paperClasses.root}`]: {
            minWidth: 243,
            boxShadow: 2,
          },
        }}
      >
        {isAuthenticated && <MenuItem onClick={() => handleNavigate('/tenant')}>テナント情報</MenuItem>}
        {isAuthenticated && <MenuItem onClick={() => handleNavigate('/user')}>ユーザー一覧</MenuItem>}
        {isAuthenticated && <MenuItem onClick={() => handleNavigate('/requesting-documents')}>必要書類一覧</MenuItem>}
        <MenuItem onClick={() => handleNavigate('/contact')}>問い合わせ</MenuItem>
        <Divider />
        <AuthMenu key='login' />
      </Menu>
    </>
  );
};

export default ToolbarMenu;
