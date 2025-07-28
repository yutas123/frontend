'use client';

import { useState } from 'react';
import { DocumentsDetailsInformationDrawer } from '@/feature/documentsDetails/component/InformationDrawer';
import { DocumentsDetailsPDFViewer } from '@/feature/documentsDetails/component/PDFViewer';
import { DocumentsDetailsTitle } from '@/feature/documentsDetails/component/Title';
import { useHead } from '@/modules/head';
import useBasePath from '@/shared/utils/hooks/useBasePath';

/**
 * 書類詳細画面
 * URL: /documents/
 * 仕様: DOC-02-01
 */

const PropertiesDocumentsDetailsPage: React.FC = () => {
  useHead({ title: '書類詳細' });

  const dummyTitle = 'ファイル名.pdf';
  const basePath = useBasePath();
  const dummyPDFUrl = `${basePath}/dummy_multipages.pdf`;

  const [openDrawer, setOpenDrawer] = useState(false); // TODO: Hooks useInfoDrawerを作成して置き換える

  const onClickInfo = () => {
    setOpenDrawer(true);
  };
  const onCloseInfo = () => {
    setOpenDrawer(false);
  };

  return (
    <>
      <DocumentsDetailsTitle title={dummyTitle} onClickButton={onClickInfo} />
      <DocumentsDetailsPDFViewer pdf={dummyPDFUrl} />
      <DocumentsDetailsInformationDrawer open={openDrawer} onClose={onCloseInfo} />
    </>
  );
};

export default PropertiesDocumentsDetailsPage;
