'use client';

import { useState } from 'react';
import { DocumentsDetailsInformationDrawer } from '@/feature/documentsDetails/component/InformationDrawer';
import { DocumentsDetailsTitle } from '@/feature/documentsDetails/component/Title';

/**
 * 物件一覧画面
 * URL: /properties/documents/details/
 * 仕様: DOC-02-01
 */

const PropertiesDocumentsDetailsPage: React.FC = () => {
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
      <DocumentsDetailsTitle title={dummyTitle} onClickButton={onClickInfo}></DocumentsDetailsTitle>
      {/* TODO: ここにPDFViewerを設置 */}
      <DocumentsDetailsInformationDrawer open={openDrawer} onClose={onCloseInfo} />
    </>
  );
};

export default PropertiesDocumentsDetailsPage;
