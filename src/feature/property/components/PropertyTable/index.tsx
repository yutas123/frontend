'use client';

import { Box, Button, Chip } from '@mui/material';
import type React from 'react';
import { DataTable } from '@/shared/ui/DataTable';
import { Pagination } from '@/shared/ui/Pagination';
import { getUniquePersonsInCharge, getUniqueInformationSources, getAvailableStatuses, getUniqueDropReasons } from '../../data/mockData';
import { usePropertyFilter } from '../../hooks/usePropertyFilter';
import type { Property, PropertyFilter, PropertyTableColumn, PropertyTableProps } from '../../types/property';
import { FilterDrawer } from '../FilterDrawer';
import { PersonInChargeSelect } from '../PersonInChargeSelect';
import { InformationSourceSelect } from '../InformationSourceSelect';
import { StatusSelect } from '../StatusSelect';
import { DropReasonSelect } from '../DropReasonSelect';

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
  onInformationSourceChange,
  onStatusChange,
  onDropReasonChange,
}: PropertyTableProps) {
  const { filter, isDrawerOpen, openDrawer, closeDrawer, applyFilter, clearFilter } = usePropertyFilter();
  
  // 各フィールドの選択肢を取得
  const personsInCharge = getUniquePersonsInCharge();
  const informationSources = getUniqueInformationSources();
  const availableStatuses = getAvailableStatuses();
  const dropReasons = getUniqueDropReasons();

  // 各フィールドの変更ハンドラー
  const handlePersonInChargeChange = (propertyId: string, newPersonInCharge: string) => {
    onPersonInChargeChange?.(propertyId, newPersonInCharge);
  };

  const handleInformationSourceChange = (propertyId: string, newInformationSource: string) => {
    onInformationSourceChange?.(propertyId, newInformationSource);
  };

  const handleStatusChange = (propertyId: string, newStatus: Property['status']) => {
    onStatusChange?.(propertyId, newStatus);
  };

  const handleDropReasonChange = (propertyId: string, newDropReason: string) => {
    onDropReasonChange?.(propertyId, newDropReason);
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
    if (column.id === 'informationSource') {
      return {
        ...column,
        renderCell: (property: Property) => (
          <InformationSourceSelect
            value={property.informationSource}
            onChange={(newValue) => handleInformationSourceChange(property.id, newValue)}
            options={informationSources}
          />
        ),
      };
    }
    if (column.id === 'status') {
      return {
        ...column,
        renderCell: (property: Property) => (
          <StatusSelect
            value={property.status}
            onChange={(newValue) => handleStatusChange(property.id, newValue)}
            options={availableStatuses}
          />
        ),
      };
    }
    if (column.id === 'dropReason') {
      return {
        ...column,
        renderCell: (property: Property) => (
          <DropReasonSelect
            value={property.dropReason}
            onChange={(newValue) => handleDropReasonChange(property.id, newValue)}
            options={dropReasons}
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
