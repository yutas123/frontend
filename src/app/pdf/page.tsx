'use client';

import { Viewer } from '@/modules/pdfViewer/components/Viewer';
import { PDFProvider } from '@/modules/pdfViewer/hooks/usePDFContext';

export default function PDFPage() {
  return (
    <PDFProvider>
      <Viewer />
    </PDFProvider>
  );
}
