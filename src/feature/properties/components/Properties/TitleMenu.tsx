'use client';

import { MoreHoriz } from '@mui/icons-material';
import { CircularProgress, IconButton, Menu, MenuItem, paperClasses } from '@mui/material';

import type React from 'react';
import { useState } from 'react';
import MenuTitle from '@/shared/ui/MenuTitle';

const ToolbarMenu = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      handleClose();
    }, 1000);
  };

  return (
    <>
      <IconButton key='toolbar-menu' onClick={handleClick}>
        <MoreHoriz />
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
        <MenuTitle title='ダウンロード' />
        <MenuItem onClick={handleDownload} disabled={isDownloading}>
          {isDownloading && (
            <IconButton>
              <CircularProgress size={12} />
            </IconButton>
          )}
          物件一覧（csv）
        </MenuItem>
      </Menu>
    </>
  );
};

export default ToolbarMenu;
