// LV08: 基本フィルタリング - カスタムフック実装

import { useState } from 'react';
import type { Property } from '../types/property-lv04';

export interface BasicFilter {
  primaryUse: string | '';
  status: Property['status'] | '';
}

export function usePropertyFilter() {
  const [filter, setFilter] = useState<BasicFilter>({
    primaryUse: '',
    status: ''
  });

  const applyFilter = (newFilter: BasicFilter) => {
    setFilter(newFilter);
  };

  const clearFilter = () => {
    setFilter({
      primaryUse: '',
      status: ''
    });
  };

  const filterProperties = (properties: Property[]): Property[] => {
    return properties.filter((property) => {
      // 主要用途でフィルタ
      const matchesPrimaryUse = !filter.primaryUse || property.primaryUse === filter.primaryUse;
      
      // ステータスでフィルタ
      const matchesStatus = !filter.status || property.status === filter.status;

      return matchesPrimaryUse && matchesStatus;
    });
  };

  return {
    filter,
    applyFilter,
    clearFilter,
    filterProperties
  };
}