'use client';

import { create } from 'zustand';
import type { Properties } from '@/feature/properties/types/properties';

interface PropertiesStoreState {
  properties: Properties[];
  filteredProperties: Properties[];
  selectedProperties: Properties | null;
  isLoading: boolean;
  error: string | null;
  isSubmitting: boolean;
}

interface PropertiesStoreActions {
  setProperties: (properties: Properties[]) => void;
  setFilteredProperties: (properties: Properties[]) => void;
  setSelectedProperties: (property: Properties | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSubmitting: (submitting: boolean) => void;
}

type PropertiesStore = PropertiesStoreState & PropertiesStoreActions;

export const usePropertiesStore = create<PropertiesStore>((set) => ({
  // State
  properties: [],
  filteredProperties: [],
  selectedProperties: null,
  isLoading: false,
  error: null,
  isSubmitting: false,

  // Actions
  setProperties: (properties) => set({ properties }),
  setFilteredProperties: (filteredProperties) => set({ filteredProperties }),
  setSelectedProperties: (selectedProperties) => set({ selectedProperties }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setSubmitting: (isSubmitting) => set({ isSubmitting }),
}));
