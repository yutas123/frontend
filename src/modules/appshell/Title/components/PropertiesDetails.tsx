'use client';

import { MoreHoriz } from '@mui/icons-material';
import { Box, Button, IconButton, Typography } from '@mui/material';
import { useRouter, useSelectedLayoutSegment } from 'next/navigation';
import { useState } from 'react';
import { BasicInfoDrawer } from '@/feature/basicInfoDialog/components/BasicInfoDrawer';
import { DocumentUploadDialog } from '@/feature/documentUpload';
import { mockBasicInfoData } from '@/feature/propertiesDeatils/components/dummyData/dummyBasicInfoData';
import { Search } from '@/shared/ui/Search';
import { StatusBadge } from '@/shared/ui/StatusBadge';
import { Title } from '@/shared/ui/Title';

type PropertiesDetailsProps = {};

const PropertiesDetailsTitle: React.FC<PropertiesDetailsProps> = (_props) => {
  const segment = useSelectedLayoutSegment();
  const router = useRouter();

  const [isOpenUploadDialog, setIsOpenUploadDialog] = useState<boolean>(false);
  const [isOpenBasicInfoDrawer, setIsOpenBasicInfoDrawer] = useState(false);
  const [basicInfoMode, setBasicInfoMode] = useState<'view' | 'edit' | null>('view');

  const onCloseUploadDialog = () => {
    setIsOpenUploadDialog(false);
  };
  const onClickUploadButton = () => {
    setIsOpenUploadDialog(true);
  };
  const mockData = {
    propertyId: '11111111-1111-1111-1111-111111111111',
  };

  const handleSearch = (value: string) => {
    router.push(`/properties/search?q=${value}`);
  };
  const getPageTitle = () => {
    switch (segment) {
      case 'summary':
        return '物件詳細｜概要';
      case 'details':
        return '物件詳細｜詳細';
      case 'documents':
        return '書類一覧';
      case 'risks':
        return 'リスク一覧';
      case 'missing-documents':
        return '不足書類一覧';
      default:
        return 'Page Title';
    }
  };

  const leftSlot = [
    <Box
      key='left-1'
      sx={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        alignContent: 'center',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 1,
      }}
    >
      <StatusBadge text='保有中' />
      <Typography key='left-1' variant='body_md_bold'>
        {getPageTitle()}
      </Typography>
      <Button
        onClick={() => {
          setBasicInfoMode('view');
          setIsOpenBasicInfoDrawer(true);
        }}
      >
        基本情報
      </Button>
      {isOpenUploadDialog && <DocumentUploadDialog onClose={onCloseUploadDialog} propertyId={mockData.propertyId} />}
      {isOpenBasicInfoDrawer && (
        <BasicInfoDrawer
          open={isOpenBasicInfoDrawer}
          mode={basicInfoMode}
          data={mockBasicInfoData} // TODO：物件詳細取得API実装
          onClose={() => setIsOpenBasicInfoDrawer(false)}
          onEdit={() => setBasicInfoMode('edit')}
          onCancelEdit={() => setBasicInfoMode('view')}
          onSave={(newData) => {
            console.log('保存データ:', newData);
            setIsOpenBasicInfoDrawer(false);
            setBasicInfoMode('view');
          }}
        />
      )}
    </Box>,
  ];
  const rightSlot = [
    <Search expand={true} isExpanded={false} key='right-0' color='white' onSearch={handleSearch} />,
    <Box key='right-1' sx={{ display: 'flex', minWidth: 85 }}>
      <Button variant='contained' onClick={onClickUploadButton}>
        書類アップロード
      </Button>
    </Box>,
    <Box key='right-2' sx={{ display: 'flex', minWidth: 60 }}>
      <IconButton>
        <MoreHoriz />
      </IconButton>
    </Box>,
  ];
  return <Title leftSlot={leftSlot} rightSlot={rightSlot} />;
};

export default PropertiesDetailsTitle;
