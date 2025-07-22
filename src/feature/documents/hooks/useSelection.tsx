'use client';
import { createContext, useContext, useRef } from 'react';
import { type StoreApi, useStore } from 'zustand';
import { createSelectionStore, type SelectionState } from '../stores/useSelectionStore';

type SelectionStoreType = StoreApi<SelectionState>;

const SelectionStoreContext = createContext<SelectionStoreType | null>(null);

export const SelectionProvider = ({ children }: { children: React.ReactNode }) => {
  const storeRef = useRef<SelectionStoreType | null>(null);
  if (!storeRef.current) {
    storeRef.current = createSelectionStore();
  }

  return <SelectionStoreContext.Provider value={storeRef.current}>{children}</SelectionStoreContext.Provider>;
};

export const useSelection = <T,>(selector: (state: SelectionState) => T): T => {
  const store = useContext(SelectionStoreContext);
  if (!store) throw new Error('useSelection must be used within SelectionProvider');
  return useStore(store, selector);
};

export const useSelectionActions = () => {
  const selectedIds = useSelection((s) => s.selectedIds);
  const setSelectedIds = useSelection((s) => s.setSelectedIds);

  return { selectedIds, setSelectedIds };
};
