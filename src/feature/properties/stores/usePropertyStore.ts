'use client';

import { create } from 'zustand';
import type { Property } from '@/feature/property/types/property';

interface PropertyStoreState {
  properties: Property[];
  filteredProperties: Property[];
  selectedProperty: Property | null;
  isLoading: boolean;
  error: string | null;
  isSubmitting: boolean;
}

interface PropertyStoreActions {
  setProperties: (properties: Property[]) => void;
  setFilteredProperties: (properties: Property[]) => void;
  setSelectedProperty: (property: Property | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSubmitting: (submitting: boolean) => void;
}

type PropertyStore = PropertyStoreState & PropertyStoreActions;

export const usePropertyStore = create<PropertyStore>((set) => ({
  // State
  properties: [],
  filteredProperties: [],
  selectedProperty: null,
  isLoading: false,
  error: null,
  isSubmitting: false,

  // Actions
  setProperties: (properties) => set({ properties }),
  setFilteredProperties: (filteredProperties) => set({ filteredProperties }),
  setSelectedProperty: (selectedProperty) => set({ selectedProperty }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setSubmitting: (isSubmitting) => set({ isSubmitting }),
}));
