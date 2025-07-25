import { Viewer } from '@/modules/pdfViewer';
import { PDFProvider } from '@/modules/pdfViewer/hooks/usePDFContext';

type PDFViewerProps = {
  pdf: string;
};

export const DocumentsDetailsPDFViewer: React.FC<PDFViewerProps> = ({ pdf }) => {
  return (
    <PDFProvider>
      <Viewer pdfUrl={pdf}></Viewer>
    </PDFProvider>
  );
};
