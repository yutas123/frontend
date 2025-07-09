'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';
import { type StoreApi, useStore } from 'zustand';
import { createPDFStore } from '@/modules/pdfViewer/stores/usePDFStore';
import type { PDFStore } from '@/modules/pdfViewer/types/pdfViewer';

type PDFStoreContextTypeActual = StoreApi<PDFStore> | null;

const PDFStoreContext = createContext<PDFStoreContextTypeActual>(null);

export const PDFProvider = ({ children }: { children: ReactNode }) => {
  const storeRef = useRef<StoreApi<PDFStore>>(null);

  if (!storeRef.current) {
    storeRef.current = createPDFStore();
  }

  return <PDFStoreContext.Provider value={storeRef.current}>{children}</PDFStoreContext.Provider>;
};

export const usePDFContext = <T,>(selector: (state: PDFStore) => T): T => {
  const store = useContext(PDFStoreContext);
  if (!store) {
    throw new Error('usePDFStore must be used within PDFStoreProvider');
  }
  return useStore(store, selector);
};

export const usePDFStore = () => {
  const store = useContext(PDFStoreContext);
  if (!store) {
    throw new Error('usePDFStore must be used within PDFStoreProvider');
  }
  return store;
};
