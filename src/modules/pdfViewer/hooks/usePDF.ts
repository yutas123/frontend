import { useCallback, useEffect } from 'react';
import { loadPdfDocument } from '../utils/pdfLoader';
import { usePDFContext } from './usePDFContext';
import { usePDFPage } from './usePDFPage';
import { usePDFScale } from './usePDFScale';

export const usePDF = () => {
  const pdfDocument = usePDFContext((state) => state.pdfDocument);
  const pdfUrl = usePDFContext((state) => state.pdfUrl);
  const thumbnails = usePDFContext((state) => state.thumbnails);
  const isLoading = usePDFContext((state) => state.isLoading);
  const error = usePDFContext((state) => state.error);
  const containerWidth = usePDFContext((state) => state.containerWidth);
  const containerHeight = usePDFContext((state) => state.containerHeight);

  const {
    currentPage,
    totalPages,
    next: goToNextPage,
    prev: goToPreviousPage,
    goto: goToPage,
    canNext: canGoToNextPage,
    canPrev: canGoToPreviousPage,
  } = usePDFPage();

  const { scale, setScale, zoomIn, zoomOut, resetZoom } = usePDFScale();

  const setPDFDocument = usePDFContext((state) => state.setPDFDocument);
  const setPDFUrl = usePDFContext((state) => state.setPDFUrl);
  const setTotalPages = usePDFContext((state) => state.setTotalPages);
  const setIsLoading = usePDFContext((state) => state.setIsLoading);
  const setError = usePDFContext((state) => state.setError);
  const setContainerSize = usePDFContext((state) => state.setContainerSize);

  const loadPDFHandler = useCallback(
    async (url: string) => {
      try {
        setIsLoading(true);
        setError(null);

        // PDF.js公式API使用
        const pdf = await loadPdfDocument(url);

        setPDFDocument(pdf);
        setPDFUrl(url);
        setTotalPages(pdf.numPages);
        goToPage(1);
        setIsLoading(false);
        return pdf;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'PDF読み込みエラー';
        console.error('PDF読み込みエラー:', err);
        setError(errorMessage);
        setIsLoading(false);
        throw err;
      }
    },
    [setPDFDocument, setPDFUrl, setTotalPages, goToPage, setIsLoading, setError]
  );

  // 滚轮缩放支持
  const handleWheel = useCallback(
    (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        const delta = -event.deltaY;
        const scaleFactor = Math.exp(delta / 1000);
        const newScale = Math.max(0.1, Math.min(5.0, scale * scaleFactor));
        setScale(newScale);
      }
    },
    [scale, setScale]
  );

  // 键盘快捷键支持
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      const { key } = event;
      let handled = false;
      switch (key) {
        case 'ArrowUp':
        case 'ArrowLeft':
          goToPreviousPage();
          handled = true;
          break;
        case 'ArrowDown':
        case 'ArrowRight':
          goToNextPage();
          handled = true;
          break;
      }
      if (handled) {
        event.preventDefault();
      }
    },
    [goToNextPage, goToPreviousPage]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('wheel', handleWheel);
    };
  }, [handleKeyDown, handleWheel]);

  return {
    pdfDocument,
    pdfUrl,
    currentPage,
    totalPages,
    thumbnails,
    scale,
    isLoading,
    error,
    containerWidth,
    containerHeight,
    loadPDF: loadPDFHandler,
    goToNextPage,
    goToPreviousPage,
    goToPage,
    zoomIn,
    zoomOut,
    resetZoom,
    setContainerSize,
    canGoToNextPage,
    canGoToPreviousPage,
  };
};
