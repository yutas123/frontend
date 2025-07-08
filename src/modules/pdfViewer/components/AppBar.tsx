'use client';

import {
  GridOn,
  KeyboardArrowDown,
  KeyboardArrowUp,
  Menu as MenuIcon,
  NavigateBefore,
  NavigateNext,
  Search,
  ZoomIn,
  ZoomOut,
} from '@mui/icons-material';
import {
  AppBar,
  Box,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import type { PDFAppBarProps } from '@/modules/pdfViewer/types/pdfViewer';
import { usePDFStore } from './PDFStoreContext';

export const PDFAppBar = ({
  sidebarOpen: _sidebarOpen,
  onToggleSidebar,
  currentPage,
  totalPages,
  onPageChange,
  onNextPage,
  onPrevPage,
  currentScale,
  onZoomChange,
  onZoomIn,
  onZoomOut,
  searchText,
  onSearchChange,
}: PDFAppBarProps) => {
  const matchesCurrent = usePDFStore((state) => state.searchMatchesCurrent);
  const matchesTotal = usePDFStore((state) => state.searchMatchesTotal);
  const showAllRects = usePDFStore((state) => state.showAllRects);
  const toggleShowAllRects = usePDFStore((state) => state.toggleShowAllRects);

  const [zoom, setZoom] = useState<number>(Math.round(currentScale * 100));

  useEffect(() => {
    setZoom(Math.round(currentScale * 100));
  }, [currentScale]);

  const handleZoomCommit = () => {
    if (!Number.isNaN(zoom) && zoom > 0) {
      onZoomChange((zoom / 100).toString());
    } else {
      setZoom(Math.round(currentScale * 100));
    }
  };

  return (
    <AppBar
      position='absolute'
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: '#424242',
      }}
    >
      <Toolbar variant='dense' sx={{ minHeight: '48px' }}>
        {/* 左側ツール */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title='サイドバー切り替え'>
            <IconButton color='inherit' onClick={onToggleSidebar} size='small'>
              <MenuIcon />
            </IconButton>
          </Tooltip>

          <Divider orientation='vertical' flexItem sx={{ mx: 1, backgroundColor: 'rgba(255,255,255,0.3)' }} />

          {/* ページナビゲーション */}
          <Tooltip title='前のページ'>
            <span>
              <IconButton color='inherit' size='small' onClick={onPrevPage} disabled={currentPage <= 1}>
                <NavigateBefore />
              </IconButton>
            </span>
          </Tooltip>

          <TextField
            size='small'
            value={currentPage}
            onChange={(e) => {
              const pageNum = parseInt(e.target.value);
              if (!Number.isNaN(pageNum)) {
                onPageChange(pageNum);
              }
            }}
            sx={{
              width: 60,
              '& .MuiInputBase-root': {
                color: 'white',
                fontSize: '0.875rem',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255,255,255,0.3)',
              },
              '& .MuiInputBase-root:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255,255,255,0.5)',
              },
            }}
          />

          <Typography variant='body2' sx={{ color: 'rgba(255,255,255,0.7)', mx: 1 }}>
            / {totalPages}
          </Typography>

          <Tooltip title='次のページ'>
            <span>
              <IconButton color='inherit' size='small' onClick={onNextPage} disabled={currentPage >= totalPages}>
                <NavigateNext />
              </IconButton>
            </span>
          </Tooltip>
        </Box>

        {/* 中央 - ズーム制御 */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mx: 3 }}>
          <Tooltip title='縮小'>
            <IconButton color='inherit' size='small' onClick={onZoomOut}>
              <ZoomOut />
            </IconButton>
          </Tooltip>

          <TextField
            size='small'
            value={zoom}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!Number.isNaN(val)) setZoom(val);
              else setZoom(0);
            }}
            onBlur={handleZoomCommit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleZoomCommit();
                e.currentTarget.blur();
              }
            }}
            sx={{
              width: 100,
              '& .MuiInputBase-root': {
                color: 'white',
                fontSize: '0.875rem',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255,255,255,0.3)',
              },
              '& .MuiInputBase-root:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255,255,255,0.5)',
              },
            }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position='end' sx={{ color: 'rgba(255,255,255,0.7)' }}>
                    %
                  </InputAdornment>
                ),
              },
            }}
          />

          <Tooltip title='拡大'>
            <IconButton color='inherit' size='small' onClick={onZoomIn}>
              <ZoomIn />
            </IconButton>
          </Tooltip>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* 検索バー (findbar相当) */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Paper sx={{ display: 'flex', alignItems: 'center', p: 0.5 }}>
            <TextField
              size='small'
              placeholder='検索...'
              value={searchText}
              onChange={(e) => onSearchChange(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position='start'>
                      <Search fontSize='small' />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ width: 200 }}
            />
            <IconButton size='small'>
              <KeyboardArrowUp />
            </IconButton>
            <IconButton size='small'>
              <KeyboardArrowDown />
            </IconButton>
            <Tooltip title={`テキストを${showAllRects ? '非表示' : '表示'}`}>
              <IconButton size='small' onClick={toggleShowAllRects} color={showAllRects ? 'primary' : 'default'}>
                <GridOn />
              </IconButton>
            </Tooltip>
            <Typography variant='caption' sx={{ px: 1, color: 'text.secondary' }}>
              {matchesCurrent} / {matchesTotal}
            </Typography>
          </Paper>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
