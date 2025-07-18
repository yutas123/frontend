'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';
import { type StoreApi, useStore } from 'zustand';
import { createPropertyDetailsStore } from '@/feature/propertiesDetails/stores/useDetailsStore';
import type { PropertyDetailsStore } from '@/feature/propertiesDetails/types/details';

type PropertyDetailsStoreContextTypeActual = StoreApi<PropertyDetailsStore> | null;

const PropertyDetailsStoreContext = createContext<PropertyDetailsStoreContextTypeActual>(null);

export const PropertyDetailsProvider = ({ children }: { children: ReactNode }) => {
  const storeRef = useRef<StoreApi<PropertyDetailsStore>>(null);

  if (!storeRef.current) {
    storeRef.current = createPropertyDetailsStore();
  }

  return (
    <PropertyDetailsStoreContext.Provider value={storeRef.current}>{children}</PropertyDetailsStoreContext.Provider>
  );
};

export const usePropertyDetailsContext = <T,>(selector: (state: PropertyDetailsStore) => T): T => {
  const store = useContext(PropertyDetailsStoreContext);
  if (!store) {
    throw new Error('usePropertyDetailsStore must be used within PropertyDetailsStoreProvider');
  }
  return useStore(store, selector);
};

export const usePropertyDetailsStore = () => {
  const store = useContext(PropertyDetailsStoreContext);
  if (!store) {
    throw new Error('usePropertyDetailsStore must be used within PropertyDetailsStoreProvider');
  }
  return store;
};
