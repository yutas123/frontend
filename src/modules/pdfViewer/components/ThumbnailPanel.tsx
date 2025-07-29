import { Box, Paper, Typography } from '@mui/material';
import Image from 'next/image';
import { usePDF, usePDFPage, usePDFScale, usePDFThumbnailViewer } from '../hooks';

export const PDFThumbnailPanel = () => {
  const { pdfDocument } = usePDF();
  const { currentPage, totalPages, goto } = usePDFPage();
  const { resetZoom } = usePDFScale();

  const { thumbnails, error } = usePDFThumbnailViewer(pdfDocument, totalPages, { width: 100 });

  const handleThumbnailClick = (pageNumber: number) => {
    if (pageNumber === currentPage) return;
    goto(pageNumber);
    resetZoom();
  };

  return (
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
  );
};
