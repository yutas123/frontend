import { useCallback, useEffect, useState } from 'react';
import { Viewer } from '@/modules/pdfViewer';
import { PDFProvider } from '@/modules/pdfViewer/hooks/usePDFContext';
import useBasePath from '@/shared/utils/hooks/useBasePath';

export const DocumentsDetailsPDFViewer = () => {
  const basePath = useBasePath();
  const dummyPDFBinary = `${basePath}/dummy_multipages.b64`;

  const [pdfUrl, setPdfUrl] = useState<string>();

  // TODO: ファイルダウンロードAPIから呼び出し
  const getData = useCallback(async (): Promise<string> => {
    const res = await fetch(dummyPDFBinary);
    return await res.text();
  }, [dummyPDFBinary]);

  useEffect(() => {
    getData().then((pdfData) => {
      setPdfUrl(`data:application/pdf;base64,${pdfData}`);
    });
  }, [getData]);

  const viewer = () => {
    if (pdfUrl) {
      return <Viewer pdfUrl={pdfUrl} />;
    }
  };

  return <PDFProvider>{viewer()}</PDFProvider>;
};
