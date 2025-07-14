import { useState } from 'react';
import type { PropertyFilter } from '@/feature/properties/types/property';

export interface UsePropertyFilterReturn {
  filter: PropertyFilter;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  applyFilter: (newFilter: PropertyFilter) => void;
  clearFilter: () => void;
  updateFilter: (partialFilter: Partial<PropertyFilter>) => void;
}

export const usePropertyFilter = (): UsePropertyFilterReturn => {
  const [filter, setFilter] = useState<PropertyFilter>({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = () => {
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const applyFilter = (newFilter: PropertyFilter) => {
    setFilter(newFilter);
    closeDrawer();
  };

  const clearFilter = () => {
    setFilter({});
  };

  const updateFilter = (partialFilter: Partial<PropertyFilter>) => {
    setFilter((prev) => ({ ...prev, ...partialFilter }));
  };

  return {
    filter,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    applyFilter,
    clearFilter,
    updateFilter,
  };
};
