'use client';

import { Menu, NavigateBefore, NavigateNext, ZoomIn, ZoomOut } from '@mui/icons-material';
import {
  AppBar,
  Box,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  inputBaseClasses,
  outlinedInputClasses,
  Switch,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { usePDFBoundingBox } from '../hooks/usePDFBoundingBox';
import { usePDFPage } from '../hooks/usePDFPage';
import { usePDFScale } from '../hooks/usePDFScale';
import { usePDFSidebar } from '../hooks/usePDFSidebar';

export const PDFHeader = () => {
  const {
    currentPage,
    totalPages,
    next: goToNextPage,
    prev: goToPreviousPage,
    goto: goToPage,
    canNext: canGoToNextPage,
    canPrev: canGoToPreviousPage,
  } = usePDFPage();
  const { scale, zoomIn, zoomOut, setScale } = usePDFScale();
  const { sidebarOpen, toggleSidebar } = usePDFSidebar();
  const { isShowBoundingBox, toggleShowBoundingBox } = usePDFBoundingBox();

  const [pageInputValue, setPageInputValue] = useState(currentPage.toString());
  const [scaleInputValue, setScaleInputValue] = useState('');

  useEffect(() => {
    setPageInputValue(currentPage.toString());
  }, [currentPage]);

  useEffect(() => {
    setScaleInputValue(Math.round(scale * 100).toString());
  }, [scale]);

  const handlePageInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPageInputValue(event.target.value);
  };

  const handlePageInputSubmit = () => {
    const pageNumber = parseInt(pageInputValue, 10);
    if (!Number.isNaN(pageNumber)) {
      goToPage(pageNumber);
    }
    setPageInputValue(currentPage.toString());
  };

  const handlePageInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handlePageInputSubmit();
    } else if (event.key === 'Escape') {
      setPageInputValue(currentPage.toString());
    }
  };

  const handleScaleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setScaleInputValue(event.target.value);
  };

  const handleScaleInputSubmit = () => {
    const scaleValue = parseFloat(scaleInputValue);
    if (!Number.isNaN(scaleValue) && scaleValue > 0) {
      const normalizedScale = scaleValue / 100;
      const clampedScale = Math.min(5.0, Math.max(0.1, normalizedScale));
      setScale(clampedScale);
    }
    setScaleInputValue(Math.round(scale * 100).toString());
  };

  const handleScaleInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleScaleInputSubmit();
    } else if (event.key === 'Escape') {
      setScaleInputValue(Math.round(scale * 100).toString());
    }
  };

  return (
    <AppBar
      position='absolute'
      sx={{
        zIndex: (theme) => theme.zIndex.drawer - 1,
        backgroundColor: (theme) => theme.palette.grey[900],
      }}
    >
      <Toolbar variant='dense' sx={{ minHeight: '48px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title={sidebarOpen ? 'サイドバーを隠す' : 'サイドバーを表示'}>
            <IconButton data-id-spec='toggle-sidebar-button' color='inherit' size='small' onClick={toggleSidebar}>
              <Menu />
            </IconButton>
          </Tooltip>

          <Divider
            orientation='vertical'
            flexItem
            sx={{
              mx: 1,
              backgroundColor: (theme) => theme.palette.grey[500],
            }}
          />

          <Tooltip title='前のページ'>
            <span>
              <IconButton color='inherit' size='small' disabled={!canGoToPreviousPage} onClick={goToPreviousPage}>
                <NavigateBefore />
              </IconButton>
            </span>
          </Tooltip>

          <TextField
            size='small'
            value={pageInputValue}
            onChange={handlePageInputChange}
            onBlur={handlePageInputSubmit}
            onKeyDown={handlePageInputKeyDown}
            sx={(theme) => ({
              width: 60,
              [`& .${inputBaseClasses.root}`]: {
                color: theme.palette.common.white,
                fontSize: theme.typography.body2.fontSize,
              },
              [`& .${outlinedInputClasses.notchedOutline}`]: {
                borderColor: theme.palette.grey[500],
              },
              [`& .${inputBaseClasses.root}:hover .${outlinedInputClasses.notchedOutline}`]: {
                borderColor: theme.palette.grey[400],
              },
            })}
          />

          <Typography variant='body2' sx={(theme) => ({ color: theme.palette.grey[400], mx: 1 })}>
            / {totalPages}
          </Typography>

          <Tooltip title='次のページ'>
            <span>
              <IconButton color='inherit' size='small' disabled={!canGoToNextPage} onClick={goToNextPage}>
                <NavigateNext />
              </IconButton>
            </span>
          </Tooltip>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mx: 3 }}>
          <Tooltip title='縮小'>
            <IconButton color='inherit' size='small' onClick={() => zoomOut()}>
              <ZoomOut />
            </IconButton>
          </Tooltip>

          <TextField
            size='small'
            value={scaleInputValue}
            onChange={handleScaleInputChange}
            onKeyDown={handleScaleInputKeyDown}
            onBlur={handleScaleInputSubmit}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <Typography variant='body2' sx={(theme) => ({ color: theme.palette.grey[400], mx: 1 })}>
                    %
                  </Typography>
                </InputAdornment>
              ),
            }}
            sx={(theme) => ({
              width: 100,
              '& .MuiOutlinedInput-root': {
                color: theme.palette.common.white,
                fontSize: theme.typography.body2.fontSize,
                '& fieldset': {
                  borderColor: theme.palette.grey[500],
                },
                '&:hover fieldset': {
                  borderColor: theme.palette.grey[400],
                },
                '&.Mui-focused fieldset': {
                  borderColor: theme.palette.primary.main,
                },
              },
              '& .MuiInputAdornment-root': {
                color: theme.palette.common.white,
              },
            })}
          />

          <Tooltip title='拡大'>
            <IconButton color='inherit' size='small' onClick={() => zoomIn()}>
              <ZoomIn />
            </IconButton>
          </Tooltip>
        </Box>

        <Box sx={{ flexGrow: 1 }} />
        <FormControlLabel
          control={<Switch checked={isShowBoundingBox} onChange={toggleShowBoundingBox} />}
          label='テキストを表示'
        />
      </Toolbar>
    </AppBar>
  );
};
