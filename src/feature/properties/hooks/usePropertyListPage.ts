import { useCallback, useMemo, useState } from 'react';
import { mockProperties } from '@/feature/properties/data/mockData';
import type { Property, PropertyFilter } from '@/feature/properties/types/property';

export function usePropertyListPage() {
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState<keyof Property>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [activeFilter, setActiveFilter] = useState<PropertyFilter>({});

  const pageSize = 10;

  // フィルタリング処理
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      // 検索クエリでフィルタ
      const matchesSearch =
        property.name.toLowerCase().includes(query.toLowerCase()) ||
        property.personInCharge.toLowerCase().includes(query.toLowerCase());

      // 主要用途でフィルタ
      const matchesPrimaryUse =
        !activeFilter.primaryUses?.length || activeFilter.primaryUses.includes(property.primaryUse);

      // 情報入手ルートでフィルタ
      const matchesInfoSource =
        !activeFilter.informationSources?.length ||
        activeFilter.informationSources.includes(property.informationSource);

      // ステータスでフィルタ
      const matchesStatus = !activeFilter.statuses?.length || activeFilter.statuses.includes(property.status);

      // ドロップ理由でフィルタ
      const matchesDropReason =
        !activeFilter.dropReasons?.length || activeFilter.dropReasons.includes(property.dropReason);

      return matchesSearch && matchesPrimaryUse && matchesInfoSource && matchesStatus && matchesDropReason;
    });
  }, [query, activeFilter]);

  // ソート処理
  const sortedProperties = useMemo(() => {
    return [...filteredProperties].sort((a, b) => {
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
  }, [filteredProperties, sortColumn, sortDirection]);

  // ページネーション用にデータを分割
  const paginatedProperties = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return sortedProperties.slice(startIndex, endIndex);
  }, [sortedProperties, currentPage]);

  // イベントハンドラー
  const handleSort = useCallback((column: keyof Property, direction: 'asc' | 'desc') => {
    setSortColumn(column);
    setSortDirection(direction);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handlePropertyClick = useCallback((property: Property) => {
    console.log('Property clicked:', property);
    // TODO: Navigate to property detail page
  }, []);

  const handleFilterChange = useCallback((filter: PropertyFilter) => {
    setActiveFilter(filter);
    setCurrentPage(1); // Reset to first page when filtering
  }, []);

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    setCurrentPage(1); // Reset to first page when searching
  }, []);

  return {
    // State
    query,
    currentPage,
    sortColumn,
    sortDirection,
    activeFilter,
    pageSize,

    // Computed
    properties: paginatedProperties,
    totalCount: sortedProperties.length,

    // Actions
    handleSort,
    handlePageChange,
    handlePropertyClick,
    handleFilterChange,
    handleSearch,
  };
}
