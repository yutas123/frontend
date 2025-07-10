import { createContext, useContext } from 'react';
import { createStore, useStore } from 'zustand';

//TODO : 要調整
interface SelectionState {
  selectedIds: string[];
  toggleId: (id: string) => void;
  setSelectedIds: (ids: string[]) => void;
  clear: () => void;
  isSelected: (id: string) => boolean;
  isAllSelected: (totalCount: number) => boolean;
}

const createSelectionStore = () =>
  createStore<SelectionState>((set, get) => ({
    selectedIds: [],
    toggleId: (id) => {
      const selected = get().selectedIds;
      set({
        selectedIds: selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id],
      });
    },
    setSelectedIds: (ids) => set({ selectedIds: ids }),
    clear: () => set({ selectedIds: [] }),
    isSelected: (id) => get().selectedIds.includes(id),
    isAllSelected: (total) => get().selectedIds.length === total && total > 0,
  }));

const SelectionContext = createContext<ReturnType<typeof createSelectionStore> | null>(null);

export const SelectionProvider = ({ children }: { children: React.ReactNode }) => {
  const store = createSelectionStore();
  return <SelectionContext.Provider value={store}>{children}</SelectionContext.Provider>;
};

export function useSelection<T>(selector: (state: SelectionState) => T): T {
  const store = useContext(SelectionContext);
  if (!store) throw new Error('useSelection must be used within a SelectionProvider');
  return useStore(store, selector);
}

export const useSelectionActions = () => {
  const toggleId = useSelection((s) => s.toggleId);
  const setSelectedIds = useSelection((s) => s.setSelectedIds);
  const clear = useSelection((s) => s.clear);
  const isSelected = useSelection((s) => s.isSelected);
  const isAllSelected = useSelection((s) => s.isAllSelected);

  return {
    toggleId,
    setSelectedIds,
    clear,
    isSelected,
    isAllSelected,
  };
};
