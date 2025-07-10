import { useSelectionStore } from '@/feature/documents/store/useSelectionStore';

export const useSelection = () => {
  const selectedIds = useSelectionStore((s) => s.selectedIds);
  const toggleId = useSelectionStore((s) => s.toggleId);
  const setSelectedIds = useSelectionStore((s) => s.setSelectedIds);
  const clear = useSelectionStore((s) => s.clear);
  const isSelected = useSelectionStore((s) => s.isSelected);
  const isAllSelected = useSelectionStore((s) => s.isAllSelected);

  return {
    selectedIds,
    toggleId,
    setSelectedIds,
    clear,
    isSelected,
    isAllSelected,
  };
};
