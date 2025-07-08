'use client';

import { Alert, Box, CircularProgress, LinearProgress, Paper, Popper, Typography } from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import type { PDFViewerContainerProps } from '@/modules/pdfViewer/types/pdfViewer';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { PDFAppBar } from './AppBar';
import { usePDFStore } from './PDFStoreContext';
import { PDFSidebar } from './Sidebar';

type MutableRect = {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
};

export const PDFViewer = () => {
  const sidebarOpen = usePDFStore((state) => state.sidebarOpen);
  const loading = usePDFStore((state) => state.loading);
  const error = usePDFStore((state) => state.error);
  const renderProgress = usePDFStore((state) => state.renderProgress);
  const pdfUrl = usePDFStore((state) => state.pdfUrl);
  const scale = usePDFStore((state) => state.scale);
  const currentPage = usePDFStore((state) => state.currentPage);
  const onDocumentLoadSuccess = usePDFStore((state) => state.onDocumentLoadSuccess);
  const onDocumentLoadError = usePDFStore((state) => state.onDocumentLoadError);
  const onDocumentLoadProgress = usePDFStore((state) => state.onDocumentLoadProgress);

  const sidebarWidth = 300;
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <Box
      component='main'
      sx={{
        flexGrow: 1,
        p: 0,
        marginTop: '48px',
        marginLeft: sidebarOpen ? 0 : `-${sidebarWidth}px`,
        transition: (theme) =>
          theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
      }}
    >
      <PDFViewerContainer
        ref={containerRef}
        loading={loading}
        error={error}
        renderProgress={renderProgress}
        pdfUrl={pdfUrl}
        scale={scale}
        currentPage={currentPage}
        onDocumentLoadSuccess={onDocumentLoadSuccess}
        onDocumentLoadError={onDocumentLoadError}
        onDocumentLoadProgress={onDocumentLoadProgress}
      />
    </Box>
  );
};

const PDFViewerContainer = ({
  loading,
  error,
  renderProgress,
  pdfUrl,
  scale,
  currentPage,
  onDocumentLoadSuccess,
  onDocumentLoadError,
  onDocumentLoadProgress,
  ...props
}: PDFViewerContainerProps & { ref?: React.Ref<HTMLDivElement> }) => {
  return (
    <Box
      {...props}
      sx={{
        width: '100%',
        height: 'calc(100vh - 48px)',
        overflow: 'auto',
        backgroundColor: '#404040',
        display: 'flex',
        justifyContent: loading ? 'center' : 'flex-start',
        alignItems: loading ? 'center' : 'flex-start',
        p: 2,
      }}
    >
      {loading ? (
        <LoadingState renderProgress={renderProgress} />
      ) : error ? (
        <Alert severity='error'>{error}</Alert>
      ) : pdfUrl ? (
        <PDFDocument
          pdfUrl={pdfUrl}
          scale={scale}
          currentPage={currentPage}
          onDocumentLoadSuccess={onDocumentLoadSuccess}
          onDocumentLoadError={onDocumentLoadError}
          onDocumentLoadProgress={onDocumentLoadProgress}
        />
      ) : (
        <Typography variant='h6' color='white'>
          PDFファイルを選択してください
        </Typography>
      )}
    </Box>
  );
};

PDFViewerContainer.displayName = 'PDFViewerContainer';

const LoadingState = ({ renderProgress }: { renderProgress: number }) => (
  <Box sx={{ textAlign: 'center', color: 'white' }}>
    <CircularProgress color='inherit' sx={{ mb: 2 }} />
    <Typography variant='h6' gutterBottom>
      PDF読み込み中...
    </Typography>
    <LinearProgress variant='determinate' value={renderProgress} sx={{ width: 300, mb: 1 }} />
    <Typography variant='body2'>{Math.round(renderProgress)}%</Typography>
  </Box>
);

interface PDFDocumentProps {
  pdfUrl: string;
  scale: number;
  currentPage: number;
  onDocumentLoadSuccess: (pdf: any) => void;
  onDocumentLoadError: (error: Error) => void;
  onDocumentLoadProgress: (progress: { loaded: number; total: number }) => void;
}

const PDFDocument = ({
  pdfUrl,
  scale,
  currentPage,
  onDocumentLoadSuccess,
  onDocumentLoadError,
  onDocumentLoadProgress,
}: PDFDocumentProps) => {
  const searchText = usePDFStore((state) => state.searchText);
  const setSearchMatches = usePDFStore((state) => state.setSearchMatches);
  const containerRef = useRef<HTMLDivElement>(null);
  const showAllRects = usePDFStore((state) => state.showAllRects);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [tooltipText, setTooltipText] = useState('');

  const escapeRegExp = useMemo(() => (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), []);

  const pdfOptions = useMemo(
    () => ({
      cMapUrl: `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjs.version}/cmaps/`,
      cMapPacked: true,
    }),
    []
  );

  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.querySelectorAll('div.pdf-search-rect').forEach((rect) => rect.remove());

    if (showAllRects && !searchText) {
      const textLayer = containerRef.current.querySelector('.react-pdf__Page__textContent') as HTMLElement | null;
      if (!textLayer) return;

      const spanNodes = Array.from(textLayer.querySelectorAll('span'));
      const layerRect = textLayer.getBoundingClientRect();

      const allRects: DOMRect[] = [];
      spanNodes.forEach((node) => {
        allRects.push(...Array.from(node.getClientRects()));
      });

      const merged: DOMRect[] = [];

      const rows: DOMRect[][] = [];
      const avgHeight = allRects.reduce((sum, r) => sum + r.height, 0) / allRects.length;
      const vertThreshold = avgHeight * 0.5;
      allRects.sort((a, b) => a.top - b.top);
      allRects.forEach((rect) => {
        const row = rows.find((r) => Math.abs(r[0].top - rect.top) < vertThreshold);
        if (row) {
          row.push(rect);
        } else {
          rows.push([rect]);
        }
      });

      rows.forEach((rowRects) => {
        rowRects.sort((a, b) => a.left - b.left);
        let current: MutableRect = {
          left: rowRects[0].left,
          top: rowRects[0].top,
          right: rowRects[0].right,
          bottom: rowRects[0].bottom,
          width: rowRects[0].width,
          height: rowRects[0].height,
        };
        for (let i = 1; i < rowRects.length; i++) {
          const r = rowRects[i];
          const gap = r.left - current.right;
          const gapThreshold = avgHeight * 1.5;
          if (gap <= gapThreshold) {
            current.right = r.right;
            current.bottom = Math.max(current.bottom, r.bottom);
            current.width = current.right - current.left;
            current.height = current.bottom - current.top;
          } else {
            merged.push({ ...current } as DOMRect);
            current = {
              left: r.left,
              top: r.top,
              right: r.right,
              bottom: r.bottom,
              width: r.width,
              height: r.height,
            };
          }
        }
        merged.push({ ...current } as DOMRect);
      });

      merged.forEach((m) => {
        const includedText: string[] = [];
        spanNodes.forEach((node) => {
          const spanRect = node.getBoundingClientRect();
          const vertOverlap = spanRect.bottom >= m.top && spanRect.top <= m.bottom;
          const horiOverlap = spanRect.right >= m.left && spanRect.left <= m.right;
          if (vertOverlap && horiOverlap) {
            includedText.push(node.textContent || '');
          }
        });
        const overlayText = includedText.join('').trim();
        const overlay = document.createElement('div');
        overlay.className = 'pdf-search-rect';
        overlay.style.position = 'absolute';
        overlay.style.top = `${m.top - layerRect.top}px`;
        overlay.style.left = `${m.left - layerRect.left}px`;
        overlay.style.width = `${m.width}px`;
        overlay.style.height = `${m.height}px`;
        overlay.style.border = '1px dashed #2196f3';
        overlay.style.pointerEvents = 'auto';
        overlay.dataset.text = overlayText;
        overlay.addEventListener('mouseenter', () => {
          setAnchorEl(overlay);
          setTooltipText(overlayText || '');
        });
        overlay.addEventListener('mouseleave', () => {
          setAnchorEl(null);
        });
        textLayer.appendChild(overlay);
      });

      return;
    }

    if (!searchText) {
      setSearchMatches(0, 0);
      return;
    }

    const textLayer = containerRef.current.querySelector('.react-pdf__Page__textContent') as HTMLElement | null;
    if (!textLayer) return;

    const spanNodes = Array.from(textLayer.querySelectorAll('span'));
    let fullText = '';
    const spanMap: { node: HTMLElement; start: number; end: number }[] = [];
    spanNodes.forEach((node) => {
      const txt = node.textContent || '';
      const start = fullText.length;
      fullText += txt;
      spanMap.push({ node, start, end: start + txt.length });
    });

    const regex = new RegExp(escapeRegExp(searchText), 'gi');
    let totalMatches = 0;
    const layerRect = textLayer.getBoundingClientRect();

    let execMatch = regex.exec(fullText);
    while (execMatch !== null) {
      const matchText = execMatch[0];
      totalMatches += 1;
      const startIdx = execMatch.index;
      const endIdx = execMatch.index + matchText.length;

      const startSpan = spanMap.find((s) => s.end > startIdx)!;
      const endSpan = spanMap.find((s) => s.end >= endIdx)!;

      if (!startSpan || !endSpan) {
        execMatch = regex.exec(fullText);
        continue;
      }

      const range = document.createRange();
      const startOffset = startIdx - startSpan.start;
      const endOffset = endIdx - endSpan.start;
      range.setStart(startSpan.node.firstChild || startSpan.node, startOffset);
      range.setEnd(endSpan.node.firstChild || endSpan.node, endOffset);

      const rects = Array.from(range.getClientRects());
      rects.forEach((r) => {
        const overlay = document.createElement('div');
        overlay.className = 'pdf-search-rect';
        overlay.style.position = 'absolute';
        overlay.style.top = `${r.top - layerRect.top}px`;
        overlay.style.left = `${r.left - layerRect.left}px`;
        overlay.style.width = `${r.width}px`;
        overlay.style.height = `${r.height}px`;
        overlay.style.border = '2px solid red';
        overlay.style.borderRadius = '2px';
        overlay.style.pointerEvents = 'auto';
        overlay.dataset.text = matchText;
        overlay.addEventListener('mouseenter', () => {
          setAnchorEl(overlay);
          setTooltipText(matchText);
        });
        overlay.addEventListener('mouseleave', () => {
          setAnchorEl(null);
        });
        textLayer.appendChild(overlay);
      });

      execMatch = regex.exec(fullText);
    }

    setSearchMatches(0, totalMatches);
  }, [searchText, setSearchMatches, showAllRects, escapeRegExp]);

  return (
    <Box
      ref={containerRef}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        minWidth: '100%',
        minHeight: '100%',
      }}
    >
      <Box sx={{ position: 'relative', display: 'inline-block' }}>
        <Document
          file={pdfUrl}
          options={pdfOptions}
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          onLoadProgress={onDocumentLoadProgress}
          loading={<LoadingState renderProgress={0} />}
          error={<Alert severity='error'>PDFファイルの読み込みに失敗しました</Alert>}
        >
          <Page
            pageNumber={currentPage}
            scale={scale}
            renderTextLayer={true}
            renderAnnotationLayer={true}
            loading={<CircularProgress />}
          />
        </Document>
        {/* Popper Tooltip */}
        <Popper open={Boolean(anchorEl)} anchorEl={anchorEl} placement='top'>
          <Paper
            sx={{
              p: 0.5,
              backgroundColor: 'rgba(0,0,0,0.75)',
              color: '#fff',
              fontSize: '0.75rem',
            }}
          >
            {tooltipText || '文字块'}
          </Paper>
        </Popper>
      </Box>
    </Box>
  );
};

export const PDFViewerFull = () => {
  const sidebarOpen = usePDFStore((state) => state.sidebarOpen);
  const setSidebarOpen = usePDFStore((state) => state.setSidebarOpen);
  const currentPage = usePDFStore((state) => state.currentPage);
  const totalPages = usePDFStore((state) => state.totalPages);
  const goToPage = usePDFStore((state) => state.goToPage);
  const nextPage = usePDFStore((state) => state.nextPage);
  const prevPage = usePDFStore((state) => state.prevPage);
  const currentScale = usePDFStore((state) => state.scale);
  const zoomIn = usePDFStore((state) => state.zoomIn);
  const zoomOut = usePDFStore((state) => state.zoomOut);
  const searchText = usePDFStore((state) => state.searchText);
  const setSearchText = usePDFStore((state) => state.setSearchText);
  const thumbnails = usePDFStore((state) => state.thumbnails);
  const updateScaleCSS = usePDFStore((state) => state.updateScaleCSS);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleZoomIn = () => {
    if (containerRef.current) {
      zoomIn(containerRef.current);
    }
  };

  const handleZoomOut = () => {
    if (containerRef.current) {
      zoomOut(containerRef.current);
    }
  };

  const handleZoomChange = (value: string) => {
    const numericValue = parseFloat(value);
    if (!Number.isNaN(numericValue) && numericValue > 0 && containerRef.current) {
      updateScaleCSS(numericValue, containerRef.current);
    }
  };

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      <PDFAppBar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        onNextPage={nextPage}
        onPrevPage={prevPage}
        currentScale={currentScale}
        onZoomChange={handleZoomChange}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        searchText={searchText}
        onSearchChange={setSearchText}
      />
      <Box sx={{ display: 'flex', flex: 1 }}>
        <PDFSidebar
          open={sidebarOpen}
          width={300}
          thumbnails={thumbnails}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageClick={goToPage}
        />
        <Box ref={containerRef} sx={{ flex: 1 }}>
          <PDFViewer />
        </Box>
      </Box>
    </Box>
  );
};
