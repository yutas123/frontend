import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface SelectionState {
  selectedIds: string[];
  toggleId: (id: string) => void;
  setSelectedIds: (ids: string[]) => void;
  clear: () => void;
  isSelected: (id: string) => boolean;
  isAllSelected: (total: number) => boolean;
}

//開発完了後、devtools削除
export const useSelectionStore = create<SelectionState>()(
  devtools((set, get) => ({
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
    isAllSelected: (total) => {
      const selected = get().selectedIds;
      return selected.length > 0 && selected.length === total;
    },
  }))
);
