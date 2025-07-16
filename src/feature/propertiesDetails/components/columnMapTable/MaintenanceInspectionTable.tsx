import type { GridColDef } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import type { MaintenanceInspectionResponse } from '../../types/details';
import { maintenanceInspectionDummy } from '../dummy/maintenance-inspection';
import { GenericDataGrid } from '../GenericDataGrid';

export default function MaintenanceInspectionTable() {
  const columns: GridColDef<MaintenanceInspectionResponse>[] = [
    { field: 'item', headerName: '項目', width: 200 },
    { field: 'legal', headerName: '法定', width: 60, renderCell: ({ value }) => (value ? '○' : '') },
    { field: 'lastAction', headerName: '最終実施項目', width: 160 },
    { field: 'content', headerName: '内容', width: 240, renderCell: ({ value }) => value.join(' / ') },
    { field: 'reference', headerName: '参照元', width: 200 },
    {
      field: 'lastUpdated',
      headerName: '最終更新日時(更新者)',
      width: 200,
      valueGetter: ({ value }) => dayjs(value).format('YYYY/MM/DD HH:mm'),
    },
  ];

  return <GenericDataGrid rows={maintenanceInspectionDummy} columns={columns} />;
}
