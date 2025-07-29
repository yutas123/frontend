'use client';

import { Box, Typography } from '@mui/material';
import type { PDFPageProxy, RenderTask } from 'pdfjs-dist';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePDFBoundingBox } from '../hooks/usePDFBoundingBox';
import { usePDFScale } from '../hooks/usePDFScale';
import type { PageViewProps } from '../types/pdfViewer';
import { loadPdfPage, type RenderContext, type RenderingState, RenderingStates } from '../utils/pdfLoader';
import { PDFBoundingBox } from './BoundingBox';

export const PageView = ({
  pdfDocument,
  pageNumber,
  visible = true,
  useCSSScale = false,
  scale: propScale,
}: PageViewProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const [renderingState, setRenderingState] = useState<RenderingState>(RenderingStates.INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [pageProxy, setPageProxy] = useState<PDFPageProxy | null>(null);
  const [basePageSize, setBasePageSize] = useState<{ width: number; height: number } | null>(null);

  const { scale: currentScale } = usePDFScale();
  const { isShowBoundingBox } = usePDFBoundingBox();

  const scale = useCSSScale ? 1.0 : propScale || 1.0;
  const actualScale = useCSSScale ? currentScale : scale;

  const renderingIdRef = useRef<number>(0);

  const cancelRendering = useCallback(() => {
    if (renderTaskRef.current) {
      renderTaskRef.current.cancel();
      renderTaskRef.current = null;
    }
    setRenderingState(RenderingStates.INITIAL);
  }, []);

  const loadPage = useCallback(async () => {
    if (!pdfDocument || pageNumber < 1 || pageNumber > pdfDocument.numPages) {
      setPageProxy(null);
      return;
    }

    try {
      const page = await loadPdfPage(pdfDocument, pageNumber);
      setPageProxy(page);
      setError(null);

      const baseViewport = page.getViewport({ scale: 1.0 });
      setBasePageSize({
        width: baseViewport.width,
        height: baseViewport.height,
      });
    } catch (err: unknown) {
      const typedError = err as Error;
      console.error('ページ読み込みエラー:', err);
      setError(typedError.message || 'ページ読み込みに失敗しました');
      setPageProxy(null);
      setBasePageSize(null);
    }
  }, [pdfDocument, pageNumber]);

  const renderPage = useCallback(async () => {
    if (!pageProxy || !canvasRef.current || !visible) return;
    cancelRendering();
    const currentRenderingId = ++renderingIdRef.current;
    setRenderingState(RenderingStates.RUNNING);
    try {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Canvas context取得失敗');
      }
      const baseViewport = pageProxy.getViewport({ scale: 1.0 });
      const renderViewport = pageProxy.getViewport({ scale: actualScale });

      if (useCSSScale) {
        canvas.width = renderViewport.width;
        canvas.height = renderViewport.height;
        canvas.style.width = `${baseViewport.width}px`;
        canvas.style.height = `${baseViewport.height}px`;
        canvas.style.transform = `scale(var(--total-scale-factor))`;
        canvas.style.transformOrigin = 'top left';
      } else {
        const viewport = pageProxy.getViewport({ scale });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;
        canvas.style.transform = 'none';
      }
      const renderContext: RenderContext = {
        canvasContext: ctx,
        viewport: renderViewport,
        intent: 'display',
        enableWebGL: false,
        renderInteractiveForms: false,
        transform: undefined,
        background: 'transparent',
      };
      const renderTask = pageProxy.render(renderContext);
      renderTaskRef.current = renderTask;
      await renderTask.promise;
      if (currentRenderingId === renderingIdRef.current) {
        setRenderingState(RenderingStates.FINISHED);
        renderTaskRef.current = null;
      }
    } catch (err: unknown) {
      const typedError = err as Error;
      if (typedError.name === 'RenderingCancelledException') {
        return;
      }
      console.error('レンダリングエラー:', err);
      setError(typedError.message || 'レンダリングに失敗しました');
      setRenderingState(RenderingStates.INITIAL);
    }
  }, [pageProxy, scale, actualScale, visible, cancelRendering, useCSSScale]);

  useEffect(() => {
    loadPage();
    return () => {
      setPageProxy(null);
    };
  }, [loadPage]);

  useEffect(() => {
    if (pageProxy && visible) {
      renderPage();
    }
    return () => {
      cancelRendering();
    };
  }, [pageProxy, visible, renderPage, cancelRendering]);

  useEffect(() => {
    return () => {
      cancelRendering();
    };
  }, [cancelRendering]);

  const _isLoading = renderingState === RenderingStates.RUNNING || !pageProxy;
  const _isLoadings = pageProxy && renderingState === RenderingStates.FINISHED;

  // TODO: 書類OCR結果取得APIのレスポンスを使用する
  const boundingBoxData = [
    { x: 89.373, y: 83.587, width: 39.187, height: 28.453, color: 'blue', thickness: 3, content: 'PDF' },
    {
      x: 128.56,
      y: 87.707,
      width: 335.947,
      height: 21.333,
      color: 'blue',
      thickness: 3,
      content: 'のアップロードテスト用に作成しました',
    },
    { x: 89.373, y: 137.654, width: 123.653, height: 37.333, color: 'blue', thickness: 3, content: 'テスト用' },
    { x: 213.013, y: 130.427, width: 87.12, height: 49.8, color: 'blue', thickness: 3, content: 'PDF' },
    { x: 89.373, y: 198.987, width: 48.0, height: 16.0, color: 'blue', thickness: 3, content: '作成者' },
  ];

  return (
    <Box
      className='page'
      sx={{
        position: 'relative',
        border: '1px solid #ccc',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        ...(basePageSize && {
          width: `round(down, var(--total-scale-factor) * ${basePageSize.width}px, var(--scale-round-x))`,
          height: `round(down, var(--total-scale-factor) * ${basePageSize.height}px, var(--scale-round-y))`,
        }),
      }}
      style={
        {
          '--pdf-page-number': pageNumber.toString(),
        } as React.CSSProperties
      }
    >
      {/* TODO: ページ単位での表示分け */}
      {/* キーの値は要検討。別ページで被りあるかもだが表示方法による？ */}
      {isShowBoundingBox && boundingBoxData.map((data) => <PDFBoundingBox {...data} key={data.x} />)}
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          transformOrigin: 'top center',
        }}
      />
      {error && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
          }}
        >
          <Typography variant='body2' color='error'>
            エラー: {error}
          </Typography>
        </Box>
      )}
      <Typography
        variant='caption'
        sx={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          backgroundColor: 'rgba(0,0,0,0.7)',
          color: 'white',
          px: 1,
          py: 0.5,
          borderRadius: 1,
        }}
      >
        {pageNumber}
      </Typography>
    </Box>
  );
};
