'use client';

import { AttachFile, Layers, PhotoLibrary, ViewList } from '@mui/icons-material';
import { Box, Drawer, Paper, ToggleButton, ToggleButtonGroup, Tooltip, Typography } from '@mui/material';
import type { PDFPageInfo, PDFSidebarProps } from '@/modules/pdfViewer/types/pdfViewer';

export const PDFSidebar = ({ open, width, thumbnails, currentPage, totalPages, onPageClick }: PDFSidebarProps) => {
  return (
    <Drawer
      variant='persistent'
      anchor='left'
      open={open}
      sx={{
        width: width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: width,
          boxSizing: 'border-box',
          marginTop: '48px',
          height: 'calc(100vh - 48px)',
        },
      }}
    >
      <Box sx={{ overflow: 'auto' }}>
        {/* サイドバータブ - 缩略图固定显示 */}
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

        {/* サイドバーコンテンツ - 只显示缩略图 */}
        <Box sx={{ p: 1 }}>
          <ThumbnailPanel
            thumbnails={thumbnails}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageClick={onPageClick}
          />
        </Box>
      </Box>
    </Drawer>
  );
};

const ThumbnailPanel = ({
  thumbnails,
  currentPage,
  totalPages,
  onPageClick,
}: {
  thumbnails: PDFPageInfo[];
  currentPage: number;
  totalPages: number;
  onPageClick: (page: number) => void;
}) => (
  <Box>
    <Typography variant='subtitle2' gutterBottom>
      ページサムネイル
    </Typography>
    <Box sx={{ display: 'grid', gap: 1 }}>
      {thumbnails.map((thumb) => (
        <Paper
          key={thumb.pageNumber}
          sx={{
            height: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: thumb.pageNumber === currentPage ? 2 : 1,
            borderColor: thumb.pageNumber === currentPage ? 'primary.main' : 'divider',
            position: 'relative',
            overflow: 'hidden',
          }}
          onClick={() => onPageClick(thumb.pageNumber)}
        >
          <Box
            component='img'
            src={thumb.canvas.toDataURL()}
            alt={`ページ ${thumb.pageNumber}`}
            sx={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
            }}
          />
          <Typography
            variant='caption'
            sx={{
              position: 'absolute',
              bottom: 4,
              right: 4,
              backgroundColor: 'rgba(0,0,0,0.7)',
              color: 'white',
              px: 1,
              borderRadius: 1,
            }}
          >
            {thumb.pageNumber}
          </Typography>
        </Paper>
      ))}
      {thumbnails.length < totalPages && (
        <Typography variant='caption' color='text.secondary' sx={{ textAlign: 'center', mt: 1 }}>
          最初の10ページのみ表示
        </Typography>
      )}
    </Box>
  </Box>
);
