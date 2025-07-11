'use client';

import { Box, Button } from '@mui/material';
import { useState } from 'react';
import { PropertyTable } from '@/feature/property/components/PropertyTable';
import { mockProperties } from '@/feature/property/data/mockData';
import type { Property, PropertyFilter } from '@/feature/property/types/property';
import { Search } from '@/shared/ui/Search';
import { Title } from '@/shared/ui/Title';

export default function PropertysPage() {
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState<keyof Property>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [activeFilter, setActiveFilter] = useState<PropertyFilter>({});
  const [properties, setProperties] = useState<Property[]>(mockProperties);

  const pageSize = 10;

  // フィルタリング処理
  const filteredProperties = properties.filter((property) => {
    // 検索クエリでフィルタ
    const matchesSearch =
      property.name.toLowerCase().includes(query.toLowerCase()) ||
      property.personInCharge.toLowerCase().includes(query.toLowerCase());

    // 主要用途でフィルタ
    const matchesPrimaryUse =
      !activeFilter.primaryUses?.length || activeFilter.primaryUses.includes(property.primaryUse);

    // 情報入手ルートでフィルタ
    const matchesInfoSource =
      !activeFilter.informationSources?.length || activeFilter.informationSources.includes(property.informationSource);

    // ステータスでフィルタ
    const matchesStatus = !activeFilter.statuses?.length || activeFilter.statuses.includes(property.status);

    // ドロップ理由でフィルタ
    const matchesDropReason =
      !activeFilter.dropReasons?.length || activeFilter.dropReasons.includes(property.dropReason);

    return matchesSearch && matchesPrimaryUse && matchesInfoSource && matchesStatus && matchesDropReason;
  });

  // ソート処理
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    const aValue = String(a[sortColumn]).toLowerCase();
    const bValue = String(b[sortColumn]).toLowerCase();

    if (aValue < bValue) {
      return sortDirection === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortDirection === 'asc' ? 1 : -1;
    }
    return 0;
  });

  // ページネーション用にデータを分割
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedProperties = sortedProperties.slice(startIndex, endIndex);

  const handleSort = (column: keyof Property, direction: 'asc' | 'desc') => {
    setSortColumn(column);
    setSortDirection(direction);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePropertyClick = (property: Property) => {
    console.log('Property clicked:', property);
    // TODO: Navigate to property detail page
  };

  const handleFilterChange = (filter: PropertyFilter) => {
    setActiveFilter(filter);
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handlePersonInChargeChange = (propertyId: string, newPersonInCharge: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, personInCharge: newPersonInCharge }
          : property
      )
    );
  };

  const handleInformationSourceChange = (propertyId: string, newInformationSource: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, informationSource: newInformationSource }
          : property
      )
    );
  };

  const handleStatusChange = (propertyId: string, newStatus: Property['status']) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, status: newStatus }
          : property
      )
    );
  };

  const handleDropReasonChange = (propertyId: string, newDropReason: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, dropReason: newDropReason }
          : property
      )
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Title text='物件一覧' />
        <Search
          placeholder='入力してください'
          searchValue={query}
          onSearch={(value) => {
            setQuery(value);
            setCurrentPage(1); // Reset to first page when searching
          }}
        />
        <Button variant='contained'>物件登録</Button>
      </Box>
      <PropertyTable
        properties={paginatedProperties}
        onPropertyClick={handlePropertyClick}
        onSort={handleSort}
        currentPage={currentPage}
        totalCount={sortedProperties.length}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        sortColumn={sortColumn}
        sortDirection={sortDirection}
        onFilterChange={handleFilterChange}
        onPersonInChargeChange={handlePersonInChargeChange}
        onInformationSourceChange={handleInformationSourceChange}
        onStatusChange={handleStatusChange}
        onDropReasonChange={handleDropReasonChange}
      />
    </Box>
  );
}
