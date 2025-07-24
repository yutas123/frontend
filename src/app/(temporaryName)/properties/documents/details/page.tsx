'use client';

import { Button, Typography } from '@mui/material';
import { useState } from 'react';
import { DocumentInformationDrawer } from '@/feature/documentsDetails/component/InformationDrawer';
import { Title } from '@/shared/ui/Title';

/**
 * 物件一覧画面
 * URL: /properties/documents/details/
 * 仕様: DOC-02-01
 */

const PropertiesDocumentsDetailsPage: React.FC = () => {
  const title = 'ファイル名.pdf';
  const [openDrawer, setOpenDrawer] = useState(false);

  const onClickInfo = () => {
    setOpenDrawer(true);
  };
  const onCloseInfo = () => {
    setOpenDrawer(false);
  };

  const titleLeftSlot = [
    <Typography key='left_1' variant='body_md_bold'>
      {title}
    </Typography>,
  ];
  const titleRightSlot = [
    <Button
      key='right_1'
      variant='outlined'
      sx={{
        backgroundColor: 'common.white',
      }}
      onClick={onClickInfo}
    >
      書類情報
    </Button>,
  ];

  return (
    <>
      <Title leftSlot={titleLeftSlot} rightSlot={titleRightSlot} />
      <DocumentInformationDrawer open={openDrawer} onClose={onCloseInfo} />
    </>
  );
};

export default PropertiesDocumentsDetailsPage;
