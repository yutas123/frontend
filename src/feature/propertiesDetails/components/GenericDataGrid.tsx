// components/common/GenericDataGrid.tsx
'use client';

import { Box } from '@mui/material';
import type { GridColDef, GridValidRowModel } from '@mui/x-data-grid';
import { DataGrid } from '@/shared/ui/DataGrid/DataGrid';

export interface GenericDataGridProps<T extends GridValidRowModel> {
  rows: T[];
  columns: GridColDef<T>[];
  loading?: boolean;
}

export function GenericDataGrid<T extends GridValidRowModel>({ rows, columns, loading }: GenericDataGridProps<T>) {
  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(r) => r.id}
        disableRowSelectionOnClick
        disableColumnMenu
        //getRowHeight={() => 'auto'}
        hideFooter
        loading={loading}
      />
    </Box>
  );
}
