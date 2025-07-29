'use client';

import { Box, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { usePDF } from '../hooks/usePDF';
import { usePDFPage } from '../hooks/usePDFPage';
import { usePDFScale } from '../hooks/usePDFScale';
import { usePDFSidebar } from '../hooks/usePDFSidebar';
import type { PDFViewerProps } from '../types/pdfViewer';
import { PDFHeader } from './Header';
import { PageView } from './PageView';
import { PDFSidebar } from './SideBar';

export const Viewer: React.FC<PDFViewerProps> = ({ pdfUrl }) => {
  const { cssVariables: hookCSSVariables } = usePDFScale();
  const { sidebarOpen } = usePDFSidebar();
  const { pdfDocument, error, loadPDF } = usePDF();
  const { currentPage } = usePDFPage();
  const [cssVariables, setCSSVariables] = useState<Record<string, string>>({
    '--total-scale-factor': '1.0',
  });

  useEffect(() => {
    if (!pdfUrl) return;
    loadPDF(pdfUrl).catch(console.error);
  }, [loadPDF, pdfUrl]);

  useEffect(() => {
    if (hookCSSVariables && Object.keys(hookCSSVariables).length > 0) {
      setCSSVariables((prev) => ({
        ...prev,
        ...hookCSSVariables,
      }));
    }
  }, [hookCSSVariables]);

  return (
    <Box
      sx={{
        height: (theme) => `calc(100% - ${theme.spacing(11.5)})`, // TODO: 共通ヘッダーとタイトル分の高さ減算。layout周りfixしたら修正
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
      style={cssVariables as React.CSSProperties}
    >
      <PDFHeader />
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
        <PDFSidebar />
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            marginLeft: sidebarOpen ? 0 : (_theme) => `-${300}px`,
            transition: (theme) =>
              theme.transitions.create('margin', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen,
              }),
          }}
        >
          <Box
            id='viewerContainer'
            sx={{
              flex: 1,
              overflow: 'auto',
              position: 'relative',
              mt: 6,
              py: 1,
            }}
            style={
              {
                containerType: 'inline-size',
                imageRendering: 'crisp-edges',
              } as React.CSSProperties
            }
          >
            <Box
              id='viewer'
              className='pdfViewer'
              sx={{
                width: 'fit-content',
                height: 'auto',
                display: 'block',
                margin: '0 auto',
              }}
            >
              {error ? (
                <Box display='flex' justifyContent='center' alignItems='center' height='100%'>
                  <Typography variant='body1' color='error'>
                    エラー: {error}
                  </Typography>
                </Box>
              ) : (
                <PageView pdfDocument={pdfDocument} pageNumber={currentPage} visible={true} useCSSScale={true} />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
