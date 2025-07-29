'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';
import { type StoreApi, useStore } from 'zustand';
import type { SnackbarStore } from '@/modules/Snackbar/types/snackbar';
import { createSnackbarStore } from '../stores/useSnackbarStore';

type SnackbarStoreContextTypeActual = StoreApi<SnackbarStore> | null;

const SnackbarStoreContext = createContext<SnackbarStoreContextTypeActual>(null);

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  const storeRef = useRef<StoreApi<SnackbarStore>>(null);

  if (!storeRef.current) {
    storeRef.current = createSnackbarStore();
  }

  return <SnackbarStoreContext.Provider value={storeRef.current}>{children}</SnackbarStoreContext.Provider>;
};

export const useSnackbarContext = <T,>(selector: (state: SnackbarStore) => T): T => {
  const store = useContext(SnackbarStoreContext);
  if (!store) {
    throw new Error('useSnackbarContext must be used within SnackbarProvider');
  }
  return useStore(store, selector);
};

export const useSnackbarStore = () => {
  const store = useContext(SnackbarStoreContext);
  if (!store) {
    throw new Error('useSnackbarStore must be used within SnackbarProvider');
  }
  return store;
};
