'use client';

import { Divider } from '@mui/material';
import { Box } from '@mui/system';
//import RentrollTable from '@/feature/details/components/columnMapTable/RentrollTable';
import { SideNaviList } from '@/feature/details/components/sideNaviList';

/**
 * 物件詳細｜詳細画面
 * useSearchParamsをSuspenseでラップして使用
 */
export default function PropertyDetailsPage() {
  //スクロールのため、親にwidthが必要、再調整
  //sidnaviをtemplateに移動
  return (
    <Box sx={{ display: 'flex', gap: 2, flexDirection: 'row', width: 'calc(100vw - 32px)' }}>
      <SideNaviList />
      <Divider orientation='vertical' flexItem />
      {/* <RentrollTable /> */}
    </Box>
  );
}
