import { Box } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import type { MaintenanceInspectionResponse } from '../../types/details';
import { maintenanceInspectionDummy } from '../dummy/maintenance-inspection';
import { GenericDataGrid } from '../GenericDataGrid';

interface MaintenanceInspectionTableProps {
  propertyId?: string;
}

export default function MaintenanceInspectionTable({ propertyId }: MaintenanceInspectionTableProps) {
  const { propertyDetails, isLoading, error } = usePropertyDetails(propertyId || '');
  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  if (error) {
    return <div>エラー: {error}</div>;
  }

  // TODO: 実際の保守点検データを使用してテーブルを実装
  // propertyDetails には API から取得したデータが含まれています
  console.log('MaintenanceInspection data:', propertyDetails);

  const columns: GridColDef<MaintenanceInspectionResponse>[] = [
    { field: 'item', headerName: '項目', width: 200 },
    { field: 'legal', headerName: '法定', width: 60, renderCell: ({ value }) => (value ? '○' : '') },
    { field: 'lastAction', headerName: '最終実施項目', width: 160 },
    {
      field: 'content',
      headerName: '内容',
      width: 240,
      renderCell: ({ value }) => (
        <Box
          component='ul'
          sx={{
            p: 0,
            m: 0,
            pl: 2,
            listStyleType: 'disc',
            listStylePosition: 'inside',
            whiteSpace: 'normal',
          }}
        >
          {(value as string[]).map((txt) => (
            <Box component='li' key={txt}>
              {txt}
            </Box>
          ))}
        </Box>
      ),
    },
    { field: 'reference', headerName: '参照元', width: 200 },
    {
      field: 'lastUpdated',
      headerName: '最終更新日時(更新者)',
      width: 200,
      valueGetter: ({ value }) => dayjs(value).format('YYYY/MM/DD HH:mm'),
    },
    // TODO: ダミーデータのため、空の列を追加
    { field: 'empty', headerName: '', width: 160 },
    // TODO: ダミーデータのため、空の列を追加
    { field: 'empty', headerName: '', width: 160 },
  ];

  // TODO: 実際のメンテナンス・点検データを使用してテーブルを実装
  if (propertyDetails) {
    console.log('Maintenance inspection data:', propertyDetails);
  }

  return <GenericDataGrid rows={maintenanceInspectionDummy} columns={columns} loading={isLoading} />;
}
