'use client';

import { useState } from 'react';
import { DocumentsDetailsInformationDrawer } from '@/feature/documentsDetails/component/InformationDrawer';
import { DocumentsDetailsPDFViewer } from '@/feature/documentsDetails/component/PDFViewer';
import { DocumentsDetailsTitle } from '@/feature/documentsDetails/component/Title';
import { useHead } from '@/modules/head';

/**
 * 書類詳細画面
 * URL: /documents/
 * 仕様: DOC-02-01
 */

const DocumentsDetailsPage: React.FC = () => {
  useHead({ title: '書類詳細' });

  const dummyTitle = 'ファイル名.pdf';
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
      <DocumentsDetailsPDFViewer />
      <DocumentsDetailsInformationDrawer open={openDrawer} onClose={onCloseInfo} />
    </>
  );
};

export default DocumentsDetailsPage;
