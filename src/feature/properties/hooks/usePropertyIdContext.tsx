'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';
import { type StoreApi, useStore } from 'zustand';
import type { PropertyIdStore } from '@/feature/properties/stores/usePropertyIdStore';
import { createPropertyIdStore } from '@/feature/properties/stores/usePropertyIdStore';

type PropertyIdStoreContextTypeActual = StoreApi<PropertyIdStore> | null;

const PropertyIdStoreContext = createContext<PropertyIdStoreContextTypeActual>(null);

export const PropertyIdProvider = ({ children }: { children: ReactNode }) => {
  const storeRef = useRef<StoreApi<PropertyIdStore>>(null);

  if (!storeRef.current) {
    storeRef.current = createPropertyIdStore();
  }

  return <PropertyIdStoreContext.Provider value={storeRef.current}>{children}</PropertyIdStoreContext.Provider>;
};

export const usePropertyIdContext = <T,>(selector: (state: PropertyIdStore) => T): T => {
  const store = useContext(PropertyIdStoreContext);
  if (!store) {
    throw new Error('usePropertyIdContext must be used within PropertyIdProvider');
  }
  return useStore(store, selector);
};

export const usePropertyIdStore = () => {
  const store = useContext(PropertyIdStoreContext);
  if (!store) {
    throw new Error('usePropertyIdStore must be used within PropertyIdProvider');
  }
  return store;
};
