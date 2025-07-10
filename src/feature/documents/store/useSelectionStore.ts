import { createStore } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface SelectionState {
  selectedIds: string[];
  toggleId: (id: string) => void;
  setSelectedIds: (ids: string[]) => void;
  clear: () => void;
  isSelected: (id: string) => boolean;
  isAllSelected: (total: number) => boolean;
}

export const createSelectionStore = () =>
  createStore<SelectionState>()(
    devtools((set, get) => ({
      selectedIds: [],
      toggleId: (id) => {
        const ids = get().selectedIds;
        set({
          selectedIds: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
        });
      },
      setSelectedIds: (ids) => set({ selectedIds: ids }),
      clear: () => set({ selectedIds: [] }),
      isSelected: (id) => get().selectedIds.includes(id),
      isAllSelected: (total) => {
        const selected = get().selectedIds;
        return selected.length === total && total > 0;
      },
    }))
  );

// 開発後devtools削除
