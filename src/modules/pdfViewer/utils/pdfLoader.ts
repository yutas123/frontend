'use client';

import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist';

let pdfjsLib: typeof import('pdfjs-dist') | null = null;

async function loadPdfLib() {
  if (!pdfjsLib) {
    pdfjsLib = await import('pdfjs-dist');
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();
  }
  return pdfjsLib;
}

export async function loadPdfDocument(url: string): Promise<PDFDocumentProxy> {
  const pdfLib = await loadPdfLib();

  const loadingTask = pdfLib.getDocument({
    url,
    cMapUrl: '/libs/pdfjs-dist@5.3.93/cmaps/',
    cMapPacked: true,
    standardFontDataUrl: '/libs/pdfjs-dist@5.3.93/standard_fonts/',
    enableXfa: true,
    maxImageSize: 16777216,
    isEvalSupported: false,
    disableFontFace: false,
    useSystemFonts: true,
  });

  return await loadingTask.promise;
}

export async function loadPdfPage(pdfDocument: PDFDocumentProxy, pageNumber: number): Promise<PDFPageProxy> {
  if (!pdfDocument) {
    throw new Error('PDFDocument is required');
  }

  if (pageNumber < 1 || pageNumber > pdfDocument.numPages) {
    throw new Error(`Invalid page number: ${pageNumber}. Document has ${pdfDocument.numPages} pages.`);
  }

  return await pdfDocument.getPage(pageNumber);
}

export { type RenderContext, RenderingStates, type RenderingStateType as RenderingState } from '../types/pdfViewer';

export async function renderPageSafely(page: PDFPageProxy, context: import('../types/pdfViewer').RenderContext) {
  try {
    const renderTask = page.render(context);
    await renderTask.promise;
    return renderTask;
  } catch (error: unknown) {
    const typedError = error as Error;
    if (typedError.name === 'RenderingCancelledException') {
      return null;
    }
    throw typedError;
  }
}
