'use client';

import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useMemo, useState } from 'react';
import { Pagination } from '@/feature/properties/components';
import type { SearchPropertiesResponse } from '@/feature/properties/types/properties';
import { DataGrid } from '@/shared/ui/DataGrid';

interface PropertiesTableProps {
  properties: SearchPropertiesResponse | undefined;
  isLoading: boolean;
}
/**
 * サーバーページネーションも可能
 * @see https://mui.com/x/react-data-grid/pagination/#server-side-pagination
 */
const PropertiesTable: React.FC<PropertiesTableProps> = ({ properties, isLoading }) => {
  const router = useRouter();
  const data = useMemo(() => properties?.items || [], [properties]);
  const total = useMemo(() => properties?.items.length || 0, [properties]);
  /**
   * ページネーションは0ベースであるが、UIは1ベースなので+1する
   */
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });
  /**
   * ページネーションは0ベースであるが、UIは1ベースなので+1する
   */
  const currentPage = paginationModel.page + 1;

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
    console.log('onPageChange', page);
    setPaginationModel((prev) => ({
      ...prev,
      page: page - 1,
    }));
    console.log('paginationModel', paginationModel);
  };

  return (
    <>
      <Pagination
        currentPage={currentPage}
        totalCount={total}
        pageSize={paginationModel.pageSize}
        onPageChange={onPageChange}
      />
      <DataGrid
        rows={data}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: paginationModel.pageSize,
              page: paginationModel.page - 1,
            },
          },
        }}
        paginationModel={paginationModel}
        pageSizeOptions={[10]}
        onPaginationModelChange={setPaginationModel}
        loading={isLoading}
        rowCount={total}
        onRowClick={(params) => handlePropertyClick(params.row.id)}
        disableRowSelectionOnClick
        hideFooterPagination={true}
      />
    </>
  );
};

export default PropertiesTable;
