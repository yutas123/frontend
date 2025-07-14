'use client';

import { Box, Button, Chip } from '@mui/material';
import type React from 'react';
import { FilterDrawer } from '@/feature/properties/components/FilterDrawer';
import { Pagination } from '@/feature/properties/components/Pagination';
import { usePropertyFilter } from '@/feature/properties/hooks/usePropertyFilter';
import type {
  Property,
  PropertyFilter,
  PropertyTableColumn,
  PropertyTableProps,
} from '@/feature/properties/types/property';
import { DataTable } from '@/shared/ui/DataTable';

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

export const propertyTableColumns: PropertyTableColumn[] = [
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
}: PropertyTableProps) {
  const { filter, isDrawerOpen, openDrawer, closeDrawer, applyFilter, clearFilter } = usePropertyFilter();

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
        {onPageChange && (
          <Pagination
            currentPage={currentPage}
            totalCount={totalCount}
            pageSize={pageSize}
            onPageChange={onPageChange}
          />
        )}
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
