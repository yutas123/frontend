'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';
import { type StoreApi, useStore } from 'zustand';
import { createDocumentsStore, type DocumentsStore } from '../stores/useDocumentsStore';

type DocumentsStoreContextTypeActual = StoreApi<DocumentsStore> | null;

const DocumentsStoreContext = createContext<DocumentsStoreContextTypeActual>(null);

export const DocumentsProvider = ({ children }: { children: ReactNode }) => {
  const storeRef = useRef<StoreApi<DocumentsStore>>(null);

  if (!storeRef.current) {
    storeRef.current = createDocumentsStore();
  }

  return <DocumentsStoreContext.Provider value={storeRef.current}>{children}</DocumentsStoreContext.Provider>;
};

export const useDocumentsContext = <T,>(selector: (state: DocumentsStore) => T): T => {
  const store = useContext(DocumentsStoreContext);
  if (!store) {
    throw new Error('useDocumentsContext must be used within DocumentsProvider');
  }
  return useStore(store, selector);
};

export const useDocumentsStore = () => {
  const store = useContext(DocumentsStoreContext);
  if (!store) {
    throw new Error('useDocumentsStore must be used within DocumentsProvider');
  }
  return store;
};
