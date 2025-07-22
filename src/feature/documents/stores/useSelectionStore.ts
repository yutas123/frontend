import { createStore } from 'zustand';

export interface SelectionState {
  selectedIds: string[];
  setSelectedIds: (ids: string[]) => void;
}

export const createSelectionStore = () =>
  createStore<SelectionState>()((set, _get) => ({
    selectedIds: [],
    setSelectedIds: (ids) => set({ selectedIds: ids }),
  }));
