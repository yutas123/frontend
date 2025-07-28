'use client';

import { Box, Drawer, drawerClasses } from '@mui/material';
import { usePDFSidebar } from '../hooks/usePDFSidebar';
import { PDFThumbnailPanel } from './ThumbnailPanel';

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
          position: 'absolute',
        },
      }}
    >
      <Box sx={{ overflow: 'auto' }}>
        <Box sx={{ p: 1 }}>
          <PDFThumbnailPanel />
        </Box>
      </Box>
    </Drawer>
  );
};
