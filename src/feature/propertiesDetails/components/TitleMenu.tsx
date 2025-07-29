'use client';

import { Delete, MoreHoriz } from '@mui/icons-material';
import { Box, CircularProgress, Divider, IconButton, Menu, MenuItem, paperClasses } from '@mui/material';

import type React from 'react';
import { useState } from 'react';
import { DocumentImportDialog } from '@/dummy/propertiesDetails/components/DocumentAnalysisResultDialog';
import { usePropertyId } from '@/feature/properties/hooks';
import { useImportAnalysis } from '@/feature/propertiesDetails/hooks/useImportAnalysis';
import MenuTitle from '@/shared/ui/MenuTitle';

const ToolbarMenu = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [isDownloading, setIsDownloading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { propertyId } = usePropertyId();
  const { documents, isLoading, error, executeImport } = useImportAnalysis();

  const handleOpen = async () => {
    if (!propertyId) return;
    await executeImport(propertyId);
    if (error) {
      // TODO：エラー通知の表示（Snackbar等）
      console.error('取り込みエラー:', error);
      return;
    }
    setDialogOpen(true);
  };

  const modalClose = () => {
    setDialogOpen(false);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDownload = (type: string) => {
    setIsDownloading(true);
    console.log(`Downloading: ${type}`);
    setTimeout(() => {
      setIsDownloading(false);
      handleClose();
    }, 1000);
  };

  const handleCopy = (destination: string) => {
    console.log(`Copying to: ${destination}`);
    handleClose();
  };

  const handleDelete = () => {
    console.log('Deleting property');
    handleClose();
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
        <MenuItem onClick={() => handleDownload('アップロード済み書類一式')} disabled={isDownloading}>
          {isDownloading && (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
              <CircularProgress size={12} />
            </Box>
          )}
          アップロード済み書類一式（zip）
        </MenuItem>
        <MenuItem onClick={() => handleDownload('書類一覧')} disabled={isDownloading}>
          {isDownloading && (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
              <CircularProgress size={12} />
            </Box>
          )}
          書類一覧（csv）
        </MenuItem>
        <MenuItem onClick={() => handleDownload('リスク一覧')} disabled={isDownloading}>
          {isDownloading && (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
              <CircularProgress size={12} />
            </Box>
          )}
          リスク一覧（csv）
        </MenuItem>
        <MenuItem onClick={() => handleDownload('不足書類一覧')} disabled={isDownloading}>
          {isDownloading && (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
              <CircularProgress size={12} />
            </Box>
          )}
          不足書類一覧（csv）
        </MenuItem>
        <MenuItem onClick={() => handleDownload('必要書類一覧')} disabled={isDownloading}>
          {isDownloading && (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
              <CircularProgress size={12} />
            </Box>
          )}
          必要書類一覧（csv）
        </MenuItem>
        <MenuItem onClick={() => handleDownload('物件一覧')} disabled={isDownloading}>
          {isDownloading && (
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 1 }}>
              <CircularProgress size={12} />
            </Box>
          )}
          物件一覧（csv）
        </MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuTitle title='ダウンロード' />
        <MenuItem onClick={() => handleCopy('SharePoint')}>SharePointにコピー</MenuItem>
        <MenuItem onClick={() => handleCopy('Box')}>Boxにコピー</MenuItem>
        <Divider sx={{ my: 1 }} />
        <MenuItem onClick={handleOpen}>書類解析結果取り込み（スタッフ）</MenuItem>
        <MenuItem
          onClick={handleDelete}
          sx={{
            color: (theme) => theme.palette.error.main,
            '&:hover': {
              backgroundColor: (theme) => `${theme.palette.error.light}20`,
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 1, color: 'error.main' }}>
            <Delete />
          </Box>
          物件削除
        </MenuItem>
      </Menu>
      <DocumentImportDialog open={dialogOpen} onClose={modalClose} documents={documents} isLoading={isLoading} />
    </>
  );
};

export default ToolbarMenu;
