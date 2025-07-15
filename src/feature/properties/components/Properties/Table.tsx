'use client';

import type { GridColDef } from '@mui/x-data-grid';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useMemo } from 'react';
import { Pagination } from '@/feature/properties/components';
import type { SearchPropertiesResponse } from '@/feature/properties/types/properties';
import { DataGrid } from '@/shared/ui/DataGrid';

interface PropertiesTableProps {
  properties: SearchPropertiesResponse | undefined;
  isLoading: boolean;
}

const PropertiesTable: React.FC<PropertiesTableProps> = ({ properties, isLoading }) => {
  const router = useRouter();
  const data = useMemo(() => properties?.items || [], [properties]);
  const total = useMemo(() => properties?.total || 0, [properties]);
  const limit = useMemo(() => properties?.limit || 10, [properties]);
  const page = useMemo(() => properties?.page || 1, [properties]);

  const handlePropertyClick = (propertyId: string) => router.push(`/properties/summary?property_id=${propertyId}`);

  // TODO: yamlで全てのAPIが定義されてから、カラムを追加する
  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: '物件名',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'status',
      headerName: 'ステータス',
      width: 120,
      // TODO: statusがstringだが、enumに変換する必要がある
      // renderCell: (params) => <Typography>{params.value}</Typography>,
    },
    {
      field: 'acquisitionRoute',
      headerName: '情報入手ルート',
      width: 120,
      // TODO: acquisitionRouteがstringだが、enumに変換する必要がある
      // renderCell: (params) => <Typography>{params.value}</Typography>,
    },
    {
      field: 'createdAt',
      headerName: '作成日',
      width: 150,
      valueFormatter: (value) => {
        return new Date(value).toLocaleDateString('ja-JP');
      },
    },
    {
      field: 'note',
      headerName: '備考',
      flex: 1,
      minWidth: 200,
    },
  ];

  const onPageChange = (page: number) => {
    router.push(`/properties?page=${page}`);
  };

  return (
    <>
      <Pagination currentPage={page} totalCount={total} pageSize={limit} onPageChange={onPageChange} />
      <DataGrid
        rows={data}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: limit,
              page: page - 1,
            },
          },
        }}
        loading={isLoading}
        pageSizeOptions={[10, 20, 50]}
        paginationMode='server'
        rowCount={total}
        onRowClick={(params) => handlePropertyClick(params.row.id)}
        disableRowSelectionOnClick
        hideFooterPagination={true}
      />
    </>
  );
};

export default PropertiesTable;
