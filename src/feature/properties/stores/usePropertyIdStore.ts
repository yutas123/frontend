import { createStore } from 'zustand';

export interface PropertyIdStore {
  propertyId: string | null;
  setPropertyId: (propertyId: string | null) => void;
  clearPropertyId: () => void;
}

export const createPropertyIdStore = () =>
  createStore<PropertyIdStore>((set) => ({
    propertyId: null,
    setPropertyId: (propertyId) => set({ propertyId }),
    clearPropertyId: () => set({ propertyId: null }),
  }));
