'use client';

import { FormControl, MenuItem, Select } from '@mui/material';
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@/feature/properties/components';
import type { SearchPropertiesResponse } from '@/feature/properties/types/properties';
import {
  ACQUISITION_ROUTE_OPTIONS,
  DROP_REASON_OPTIONS,
  PROPERTY_STATUS_OPTIONS,
} from '@/feature/properties/types/schema';
import { updateProperty } from '@/feature/propertiesDetails/services';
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
  const data = useMemo(
    () => (properties?.items || []).map((item, index) => ({ ...item, _index: index })),
    [properties]
  );

  /**
   * DataGrid に表示する行データ（ローカルで状態管理して即時反映）
   */
  const [rows, setRows] = useState<typeof data>(data);

  useEffect(() => {
    setRows(data);
  }, [data]);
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

  // TODO: 担当者IDを使用して物件詳細ページに遷移（暫定的な実装） これはダミーデータなので、実際のデータに変更する必要がある
  const handlePropertyClick = (propertyId: string) => {
    console.log(propertyId);
    router.push(`/properties/details/land/?property_id=${propertyId}`);
  };

  // 値変更ハンドラー
  const handleFieldChange = useCallback(
    async (rowId: string, field: string, newValue: unknown) => {
      console.log('Field changed:', { rowId, field, newValue });

      // rowId は複数フィールドを連結しているため、元データから該当行を特定する
      const propertyData = rows.find(
        (item) =>
          `${item.propertyName}-${item.projectName}-${item.assigneeId}-${item.createdAt}-${item._index}` === rowId
      );

      if (!propertyData?.propertyId) {
        console.error('物件データが見つかりません:', rowId);
        return;
      }

      const propertyId = propertyData.propertyId;

      const createUpdateData = (field: string, value: unknown): Record<string, unknown> => {
        const updateData: Record<string, unknown> = {};

        switch (field) {
          case 'acquisitionRoute':
            updateData.acquisitionRoute = value;
            break;
          case 'status':
            updateData.status = value;
            break;
          case 'dropReason':
            updateData.dropReason = value;
            break;
          case 'assigneeId':
            updateData.assignedTo = value;
            break;
          case 'propertyName':
            updateData.name = value;
            break;
          case 'evaluationStartDate':
            updateData.evaluationStart = value;
            break;
          case 'purchaseDate':
            updateData.purchaseDate = value;
            break;
          case 'dealDeadline':
            updateData.dealDeadline = value;
            break;
          default:
            updateData[field] = value;
            break;
        }

        return updateData;
      };

      const updateData = createUpdateData(field, newValue);

      try {
        await updateProperty(propertyId, updateData as any);

        setRows((prev) =>
          prev.map((r) =>
            `${r.propertyName}-${r.projectName}-${r.assigneeId}-${r.createdAt}-${r._index}` === rowId
              ? { ...r, [field]: newValue }
              : r
          )
        );

        console.log('更新成功:', {
          propertyId,
          field,
          newValue,
          updateData,
        });
      } catch (error) {
        console.error('更新エラー:', error);
      }
    },
    [rows]
  );

  // TODO: yamlで全てのAPIが定義されてから、カラムを追加する
  const columns: GridColDef[] = [
    {
      field: 'propertyName',
      headerName: '物件名',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'projectName',
      headerName: 'プロジェクト名',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'mainUsage',
      headerName: '主要用途',
      width: 120,
    },
    {
      field: 'location',
      headerName: '所在地',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'assigneeId',
      headerName: '担当者名',
      width: 120,
      valueFormatter: (value) => {
        // assigneeIdから担当者名を取得（実際のデータでは別のマッピングが必要）
        if (value === 'user-123') return '田中ゆうき';
        if (value === 'user-456') return '五十嵐なおこ';
        return value || '';
      },
    },
    {
      field: 'acquisitionRoute',
      headerName: '情報入手ルート',
      width: 130,
      renderCell: (params) => (
        <FormControl size='small' fullWidth>
          <Select
            value={params.value || ''}
            onChange={(e) => handleFieldChange(params.id.toString(), 'acquisitionRoute', e.target.value)}
            onClick={(e) => e.stopPropagation()}
            displayEmpty
            variant='standard'
            disableUnderline
            sx={{
              '& .MuiSelect-select': {
                padding: '4px 8px',
                fontSize: '0.875rem',
              },
            }}
          >
            {ACQUISITION_ROUTE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ),
    },
    {
      field: 'status',
      headerName: 'ステータス',
      width: 120,
      renderCell: (params) => (
        <FormControl size='small' fullWidth>
          <Select
            value={params.value || ''}
            onChange={(e) => handleFieldChange(params.id.toString(), 'status', e.target.value)}
            onClick={(e) => e.stopPropagation()}
            displayEmpty
            variant='standard'
            disableUnderline
            sx={{
              '& .MuiSelect-select': {
                padding: '4px 8px',
                fontSize: '0.875rem',
              },
            }}
          >
            {PROPERTY_STATUS_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ),
    },
    {
      field: 'evaluationStartDate',
      headerName: '検討開始日',
      width: 110,
      valueFormatter: (value) => {
        return new Date(value).toLocaleDateString('ja-JP');
      },
    },
    {
      field: 'dealDeadline',
      headerName: '優先交渉期限',
      width: 100,
      valueFormatter: (value) => {
        return value ? '有' : '無';
      },
    },
    {
      field: 'purchaseDate',
      headerName: '購入日',
      width: 110,
      valueFormatter: (value) => {
        return new Date(value).toLocaleDateString('ja-JP');
      },
    },
    {
      field: 'dropReason',
      headerName: 'ドロップ理由',
      width: 120,
      renderCell: (params) => (
        <FormControl size='small' fullWidth>
          <Select
            value={params.value || ''}
            onChange={(e) => handleFieldChange(params.id.toString(), 'dropReason', e.target.value)}
            displayEmpty
            variant='standard'
            disableUnderline
            onClick={(e) => e.stopPropagation()}
            sx={{
              '& .MuiSelect-select': {
                padding: '4px 8px',
                fontSize: '0.875rem',
              },
            }}
          >
            <MenuItem value=''>
              <em>-</em>
            </MenuItem>
            {DROP_REASON_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      ),
    },
    {
      field: 'inspectionNotes',
      headerName: '定期点検指摘事項',
      width: 120,
      valueFormatter: (value) => {
        return value ? '有' : '無';
      },
    },
    {
      field: 'missingDocuments',
      headerName: '不足書類',
      width: 100,
      valueFormatter: (value) => {
        return value ? '有' : '無';
      },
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
        rows={rows}
        columns={columns}
        getRowId={(row) => `${row.propertyName}-${row.projectName}-${row.assigneeId}-${row.createdAt}-${row._index}`} // 複数フィールドの組み合わせ+インデックスでユニークIDを生成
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
        onRowClick={(params) => handlePropertyClick(params.row.propertyId)}
        disableRowSelectionOnClick
        hideFooterPagination={true}
      />
    </>
  );
};

export default PropertiesTable;
