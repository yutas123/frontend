'use client';

import { Box, Button, Chip } from '@mui/material';
import type React from 'react';
import { DataTable } from '@/shared/ui/DataTable';
import { Pagination } from '@/shared/ui/Pagination';
import { getUniquePersonsInCharge } from '../../data/mockData';
import { usePropertyFilter } from '../../hooks/usePropertyFilter';
import type { Property, PropertyFilter, PropertyTableColumn, PropertyTableProps } from '../../types/property';
import { FilterDrawer } from '../FilterDrawer';
import { PersonInChargeSelect } from '../PersonInChargeSelect';

const formatDate = (dateString: string): string => {
  if (!dateString || dateString === '無') return '無';
  return dateString;
};

const formatStatus = (status: Property['status']): React.ReactNode => {
  const statusMap: Record<
    Property['status'],
    { label: string; color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' }
  > = {
    pending: { label: '保有中', color: 'info' },
    reviewing: { label: '検討中', color: 'warning' },
    approved: { label: '承認済', color: 'success' },
    rejected: { label: '却下', color: 'error' },
    sold: { label: '売却済', color: 'success' },
  };

  const statusInfo = statusMap[status];
  return <Chip label={statusInfo.label} color={statusInfo.color} size='small' variant='outlined' />;
};

const basePropertyTableColumns: PropertyTableColumn[] = [
  {
    id: 'name',
    label: '物件名',
    minWidth: 180,
    sortable: true,
  },
  {
    id: 'projectName',
    label: 'プロジェクト名',
    minWidth: 180,
    sortable: true,
  },
  {
    id: 'primaryUse',
    label: '主要用途',
    minWidth: 100,
    sortable: true,
  },
  {
    id: 'location',
    label: '所在地',
    minWidth: 200,
    sortable: true,
  },
  {
    id: 'personInCharge',
    label: '担当者名',
    minWidth: 120,
    sortable: true,
  },
  {
    id: 'informationSource',
    label: '情報入手ルート',
    minWidth: 130,
    sortable: true,
  },
  {
    id: 'status',
    label: 'ステータス',
    minWidth: 110,
    sortable: true,
    format: (value) => formatStatus(value as Property['status']),
  },
  {
    id: 'studyStartDate',
    label: '検討開始日',
    minWidth: 120,
    sortable: true,
    format: formatDate,
  },
  {
    id: 'negotiationPeriod',
    label: '交渉期間',
    minWidth: 100,
    sortable: true,
  },
  {
    id: 'purchaseDate',
    label: '購入日',
    minWidth: 120,
    sortable: true,
    format: formatDate,
  },
  {
    id: 'dropReason',
    label: 'ドロップ理由',
    minWidth: 130,
    sortable: true,
  },
  {
    id: 'inspectionIssues',
    label: '定期点検指摘事項',
    minWidth: 150,
    sortable: true,
  },
  {
    id: 'missingDocuments',
    label: '不足書類',
    minWidth: 120,
    sortable: true,
  },
];

export function PropertyTable({
  properties,
  onPropertyClick,
  onSort,
  currentPage = 1,
  totalCount = 0,
  pageSize = 10,
  onPageChange,
  sortColumn,
  sortDirection,
  onFilterChange,
  onPersonInChargeChange,
}: PropertyTableProps) {
  const { filter, isDrawerOpen, openDrawer, closeDrawer, applyFilter, clearFilter } = usePropertyFilter();
  
  // 担当者リストを取得
  const personsInCharge = getUniquePersonsInCharge();

  // 担当者変更ハンドラー
  const handlePersonInChargeChange = (propertyId: string, newPersonInCharge: string) => {
    onPersonInChargeChange?.(propertyId, newPersonInCharge);
  };

  // カラム定義を動的に生成
  const propertyTableColumns: PropertyTableColumn[] = basePropertyTableColumns.map(column => {
    if (column.id === 'personInCharge') {
      return {
        ...column,
        renderCell: (property: Property) => (
          <PersonInChargeSelect
            value={property.personInCharge}
            onChange={(newValue) => handlePersonInChargeChange(property.id, newValue)}
            options={personsInCharge}
          />
        ),
      };
    }
    return column;
  });

  const handleRowClick = (property: Property) => {
    onPropertyClick?.(property);
  };

  const handleApplyFilter = (newFilter: PropertyFilter) => {
    applyFilter(newFilter);
    onFilterChange?.(newFilter);
  };

  const handleClearFilter = () => {
    clearFilter();
    onFilterChange?.({});
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Button
          variant='outlined'
          size='small'
          onClick={openDrawer}
          sx={{
            minWidth: 'auto',
            p: 0.5,
            borderColor: 'grey.400',
            color: 'grey.700',
          }}
        >
          ☰
        </Button>
      </Box>
      <DataTable
        columns={propertyTableColumns}
        data={properties}
        onRowClick={handleRowClick}
        onSort={onSort}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        emptyMessage='物件データが見つかりません'
      />
      {onPageChange && (
        <Pagination currentPage={currentPage} totalCount={totalCount} pageSize={pageSize} onPageChange={onPageChange} />
      )}
      <FilterDrawer
        open={isDrawerOpen}
        onClose={closeDrawer}
        onApplyFilter={handleApplyFilter}
        onClearFilter={handleClearFilter}
        currentFilter={filter}
      />
    </Box>
  );
}
