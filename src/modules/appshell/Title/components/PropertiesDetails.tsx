'use client';

import { MoreHoriz } from '@mui/icons-material';
import { Box, Button, IconButton, Typography } from '@mui/material';
import { useRouter, useSelectedLayoutSegment } from 'next/navigation';
import { Search } from '@/shared/ui/Search';
import { StatusBadge } from '@/shared/ui/StatusBadge';
import { Title } from '@/shared/ui/Title';

type PropertiesDetailsProps = {};

const PropertiesDetailsTitle: React.FC<PropertiesDetailsProps> = (_props) => {
  const segment = useSelectedLayoutSegment();
  const router = useRouter();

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
        sx={{
          pointerEvents: 'none',
        }}
      >
        基本情報
      </Button>
    </Box>,
  ];
  const rightSlot = [
    <Search expand={true} isExpanded={false} key='right-0' color='white' onSearch={handleSearch} />,
    <Box key='right-1' sx={{ display: 'flex', minWidth: 85 }}>
      <Button variant='contained'>書類アップロード</Button>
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
