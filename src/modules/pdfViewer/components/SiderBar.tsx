'use client';

import { AttachFile, Layers, PhotoLibrary, ViewList } from '@mui/icons-material';
import { Box, Drawer, drawerClasses, Paper, ToggleButton, ToggleButtonGroup, Tooltip, Typography } from '@mui/material';
import Image from 'next/image';
import { usePDF } from '../hooks/usePDF';
import { usePDFPage } from '../hooks/usePDFPage';
import { usePDFScale } from '../hooks/usePDFScale';
import { usePDFSidebar } from '../hooks/usePDFSidebar';
import { usePDFThumbnailViewer } from '../hooks/usePDFThumbnailViewer';

export const PDFSidebar = () => {
  const { sidebarOpen } = usePDFSidebar();
  const width = 300;

  return (
    <Drawer
      data-id-spec='pdf-sidebar-drawer'
      variant='persistent'
      anchor='left'
      open={sidebarOpen}
      sx={{
        width: width,
        flexShrink: 0,
        [`& .${drawerClasses.paper}`]: {
          width: width,
          boxSizing: 'border-box',
          marginTop: '48px',
          height: 'calc(100vh - 48px)',
        },
      }}
    >
      <Box sx={{ overflow: 'auto' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <ToggleButtonGroup value='thumbnails' exclusive fullWidth size='small'>
            <ToggleButton value='thumbnails' selected>
              <Tooltip title='サムネイル'>
                <PhotoLibrary />
              </Tooltip>
            </ToggleButton>
            <ToggleButton value='outline' disabled>
              <Tooltip title='アウトライン（無効）'>
                <ViewList />
              </Tooltip>
            </ToggleButton>
            <ToggleButton value='attachments' disabled>
              <Tooltip title='添付ファイル（無効）'>
                <AttachFile />
              </Tooltip>
            </ToggleButton>
            <ToggleButton value='layers' disabled>
              <Tooltip title='レイヤー（無効）'>
                <Layers />
              </Tooltip>
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Box sx={{ p: 1 }}>
          <ThumbnailPanel />
        </Box>
      </Box>
    </Drawer>
  );
};

const ThumbnailPanel = () => {
  const { pdfDocument } = usePDF();
  const { currentPage, totalPages, goto } = usePDFPage();
  const { resetZoom } = usePDFScale();

  const { thumbnails, error, totalGenerated } = usePDFThumbnailViewer(pdfDocument, totalPages, { width: 100 });

  const handleThumbnailClick = (pageNumber: number) => {
    if (pageNumber === currentPage) return;
    goto(pageNumber);
    resetZoom();
  };

  return (
    <Box>
      <Typography variant='subtitle2' gutterBottom>
        ページサムネイル ({totalGenerated}/{totalPages})
      </Typography>
      <Box sx={{ display: 'grid', gap: 1 }}>
        {thumbnails.map((thumbnailItem) => (
          <Paper
            key={thumbnailItem.pageNumber}
            onClick={() => handleThumbnailClick(thumbnailItem.pageNumber)}
            sx={(theme) => ({
              height: 120,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              border: thumbnailItem.pageNumber === currentPage ? 2 : 1,
              borderColor: thumbnailItem.pageNumber === currentPage ? 'primary.main' : 'divider',
              position: 'relative',
              overflow: 'hidden',
              backgroundColor: theme.palette.grey[200],
            })}
          >
            {thumbnailItem.dataUrl && (
              <Image
                src={thumbnailItem.dataUrl}
                alt={`Page ${thumbnailItem.pageNumber}`}
                width={90}
                height={108}
                style={{
                  maxWidth: '90%',
                  maxHeight: '90%',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            )}
            <Typography
              variant='caption'
              sx={(theme) => ({
                position: 'absolute',
                bottom: 4,
                right: 4,
                backgroundColor: theme.palette.grey[900],
                color: theme.palette.common.white,
                px: 1,
                borderRadius: 1,
              })}
            >
              {thumbnailItem.pageNumber}
            </Typography>
          </Paper>
        ))}
        {error && (
          <Typography variant='caption' color='error' sx={{ textAlign: 'center', mt: 1 }}>
            {error}
          </Typography>
        )}
      </Box>
    </Box>
  );
};
