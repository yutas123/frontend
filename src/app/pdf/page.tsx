'use client';

import { Viewer } from '@/modules/pdfViewer/components/Viewer';
import { PDFProvider } from '@/modules/pdfViewer/hooks/usePDFContext';

export default function PDFPage() {
  const pdfUrl = '/compressed.tracemonkey-pldi-08.pdf';
  return (
    <PDFProvider>
      <Viewer pdfUrl={pdfUrl} />
    </PDFProvider>
  );
}
