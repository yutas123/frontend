'use client';
import { Box } from '@mui/system';
import type { GridColDef } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import ReferenceButton from '@/shared/ui/ReferenceButton';
import type { LandDetailsResponse } from '../../types/details';
import { landDummy } from '../dummy/land';
import { GenericDataGrid } from '../GenericDataGrid';

interface LandTableProps {
  propertyId?: string;
}

export default function LandTable({ propertyId }: LandTableProps) {
  const router = useRouter();
  const { propertyDetails, isLoading, error } = usePropertyDetails(propertyId || '');
  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  if (error) {
    return <div>エラー: {error}</div>;
  }

  // TODO: 実際の土地データを使用してテーブルを実装
  // propertyDetails には API から取得したデータが含まれています
  console.log('Land data:', propertyDetails);

  // URL未定
  const handleReferenceClick = (path: string) => {
    router.push(path);
  };
  const columns: GridColDef<LandDetailsResponse>[] = [
    {
      field: 'item',
      headerName: '項目',
      // 下記のクラス名は何も反映されていないです。陳さん実装後、対応お願いします！
      cellClassName: 'highlight-item-column',
      width: 150,
    },
    {
      field: 'content',
      headerName: '内容',
      width: 200,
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
    {
      field: 'lastUpdated',
      headerName: '最終更新日時',
      width: 160,
      valueGetter: (_value, row) => (row.lastUpdated ? new Date(row.lastUpdated) : null),
      valueFormatter: (value) => (value ? dayjs(value).format('YYYY/MM/DD HH:mm') : ''),
    },
    { field: 'updater', headerName: '更新者', width: 150 },
    // TODO: ダミーデータのため、空の列を追加
    { field: 'empty', headerName: '', width: 160 },
    // TODO: ダミーデータのため、空の列を追加
    { field: 'empty', headerName: '', width: 160 },
  ];

  // TODO: 実際の土地データを使用してテーブルを実装
  // propertyDetails には API から取得したデータが含まれています
  if (propertyDetails) {
    console.log('Land data:', propertyDetails);
  }

  return <GenericDataGrid rows={landDummy} columns={columns} loading={isLoading} />;
}
