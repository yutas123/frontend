'use client';

import type { PDFDocumentProxy, PDFPageProxy, RenderTask } from 'pdfjs-dist';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ThumbnailItem, ThumbnailOptions, UsePDFThumbnailViewerResult } from '../types/pdfViewer';
import { loadPdfPage, RenderingStates } from '../utils/pdfLoader';

/**
 * PDF.js公式のPDFThumbnailViewerパターンに基づいたReact Hook
 *
 * @see https://github.com/mozilla/pdf.js/blob/master/web/pdf_thumbnail_view.js
 * @see https://github.com/mozilla/pdf.js/blob/master/web/pdf_thumbnail_viewer.js
 */

export function usePDFThumbnailViewer(
  pdfDocument: PDFDocumentProxy | null,
  totalPages: number,
  options: ThumbnailOptions = {}
): UsePDFThumbnailViewerResult {
  const { width = 100, height, scale } = options;

  const [thumbnails, setThumbnails] = useState<ThumbnailItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalGenerated, setTotalGenerated] = useState(0);

  const renderTasksRef = useRef<Map<number, RenderTask>>(new Map());
  const abortControllerRef = useRef<AbortController | null>(null);
  const currentDocumentRef = useRef<PDFDocumentProxy | null>(null);

  const cancelAllRenderTasks = useCallback(() => {
    renderTasksRef.current.forEach((task, pageNum) => {
      try {
        task.cancel();
      } catch (error) {
        console.error(`サムネイル生成エラー (ページ ${pageNum}):`, error);
      }
    });
    renderTasksRef.current.clear();

    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
  }, []);

  const generateThumbnail = useCallback(
    async (page: PDFPageProxy, pageNumber: number, abortSignal: AbortSignal): Promise<ThumbnailItem | null> => {
      if (abortSignal.aborted) return null;

      try {
        const existingTask = renderTasksRef.current.get(pageNumber);
        if (existingTask) {
          existingTask.cancel();
          renderTasksRef.current.delete(pageNumber);
        }

        const baseViewport = page.getViewport({ scale: 1.0 });
        let thumbnailScale = scale;

        if (!thumbnailScale) {
          if (height) {
            thumbnailScale = height / baseViewport.height;
          } else {
            thumbnailScale = width / baseViewport.width;
          }
        }

        const viewport = page.getViewport({ scale: thumbnailScale });

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          throw new Error('Canvas context取得失敗');
        }

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const renderContext = {
          canvasContext: ctx,
          viewport: viewport,
          intent: 'display',
        };

        const renderTask = page.render(renderContext);
        renderTasksRef.current.set(pageNumber, renderTask);

        await renderTask.promise;

        if (abortSignal.aborted) {
          return null;
        }

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);

        canvas.width = 0;
        canvas.height = 0;
        renderTasksRef.current.delete(pageNumber);

        return {
          pageNumber,
          dataUrl,
          renderingState: RenderingStates.FINISHED,
          width: viewport.width,
          height: viewport.height,
        };
      } catch (err: unknown) {
        renderTasksRef.current.delete(pageNumber);

        const typedError = err as Error;
        if (typedError.name === 'RenderingCancelledException') {
          return null;
        }

        console.error(`サムネイル生成エラー (ページ ${pageNumber}):`, err);
        return {
          pageNumber,
          dataUrl: null,
          renderingState: RenderingStates.INITIAL,
          width: 0,
          height: 0,
        };
      }
    },
    [width, height, scale]
  );

  const generateAllThumbnails = useCallback(async () => {
    if (!pdfDocument || !totalPages) {
      setThumbnails([]);
      setTotalGenerated(0);
      return;
    }

    if (currentDocumentRef.current === pdfDocument) {
      return;
    }

    setLoading(true);
    setError(null);
    setTotalGenerated(0);

    cancelAllRenderTasks();

    const abortController = new AbortController();
    abortControllerRef.current = abortController;
    currentDocumentRef.current = pdfDocument;

    const initialThumbnails: ThumbnailItem[] = Array.from({ length: totalPages }, (_, i) => ({
      pageNumber: i + 1,
      dataUrl: null,
      renderingState: RenderingStates.INITIAL,
      width: 0,
      height: 0,
    }));

    setThumbnails(initialThumbnails);

    try {
      for (let i = 1; i <= totalPages; i++) {
        if (abortController.signal.aborted) break;

        const page = await loadPdfPage(pdfDocument, i);
        const thumbnail = await generateThumbnail(page, i, abortController.signal);

        if (!abortController.signal.aborted && thumbnail) {
          setThumbnails((prev) => {
            const updated = [...prev];
            updated[i - 1] = thumbnail;
            return updated;
          });

          if (thumbnail.dataUrl) {
            setTotalGenerated((prev) => prev + 1);
          }
        }
      }
    } catch (err: unknown) {
      const typedError = err as Error;
      if (!abortController.signal.aborted) {
        console.error('サムネイル生成エラー:', err);
        setError(typedError.message || 'サムネイル生成に失敗しました');
      }
    } finally {
      setLoading(false);
    }
  }, [pdfDocument, totalPages, generateThumbnail, cancelAllRenderTasks]);

  const refreshThumbnails = useCallback(() => {
    currentDocumentRef.current = null;
  }, []);

  useEffect(() => {
    generateAllThumbnails();
  }, [generateAllThumbnails]);

  useEffect(() => {
    return () => {
      cancelAllRenderTasks();
      currentDocumentRef.current = null;
    };
  }, [cancelAllRenderTasks]);

  return {
    thumbnails,
    loading,
    error,
    totalGenerated,
    refreshThumbnails,
  };
}
