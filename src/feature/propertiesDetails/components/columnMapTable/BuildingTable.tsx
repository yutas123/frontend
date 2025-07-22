'use client';

import { Box } from '@mui/system';
import type { GridColDef } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import ReferenceButton from '@/shared/ui/ReferenceButton';
import type { LandDetailsResponse } from '../../types/details';
import { buildingDummy } from '../dummy/building';
import { GenericDataGrid } from '../GenericDataGrid';

export default function BuildingTable() {
  const router = useRouter();

  const handleReferenceClick = (path: string) => {
    router.push(path);
  };

  const columns: GridColDef<LandDetailsResponse>[] = [
    {
      field: 'item',
      headerName: '項目',
      // TODO： shared/uiのDataGridに行タイトルの色設定
      cellClassName: 'highlight-item-column',
      width: 150,
    },
    {
      field: 'content',
      headerName: '内容',
      width: 200,
      renderCell: (params) => (
        <Box
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'pre-line',
          }}
        >
          {params.value}
        </Box>
      ),
    },
    { field: 'remark', headerName: '備考', width: 150 },
    {
      field: 'reference',
      headerName: '参照元',
      width: 200,
      renderCell: (params) => {
        const value = params.row.reference;
        if (value) {
          return (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                minWidth: 0,
              }}
            >
              <Box
                component='span'
                sx={{
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {value}
              </Box>
              <ReferenceButton onClick={() => handleReferenceClick(value)}>参照箇所</ReferenceButton>
            </Box>
          );
        }
      },
    },
    //TODO: dayjs一元管理
    {
      field: 'lastUpdated',
      headerName: '最終更新日時',
      width: 160,
      valueGetter: (_value, row) => (row.lastUpdated ? new Date(row.lastUpdated) : null),
      valueFormatter: (value) => (value ? dayjs(value).format('YYYY/MM/DD HH:mm') : ''),
    },
    { field: 'updater', headerName: '更新者', width: 150 },
  ];

  return <GenericDataGrid rows={buildingDummy} columns={columns} />;
}
