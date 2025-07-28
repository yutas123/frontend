import { arrayMove } from '@dnd-kit/sortable';
import { type GridColDef, gridClasses } from '@mui/x-data-grid';
import { useEffect } from 'react';

export const useColumnDragAndDrop = (
  isDragAndDrop: boolean,
  containerRef: React.RefObject<HTMLDivElement | null>,
  columns: GridColDef[],
  setColumns: React.Dispatch<React.SetStateAction<GridColDef[]>>,
  color: {
    hover: string;
  }
) => {
  useEffect(() => {
    if (!containerRef.current || !isDragAndDrop) return;

    const setupDragAndDrop = () => {
      const columnHeaders = containerRef.current?.querySelectorAll(`.${gridClasses.columnHeader}`);
      if (!columnHeaders) return;

      columnHeaders.forEach((header, index) => {
        const element = header as HTMLElement;
        const field = columns[index]?.field;

        if (field && element) {
          element.onmousedown = null;
          element.ondragstart = null;
          element.ondragover = null;
          element.ondrop = null;

          element.draggable = true;
          element.style.cursor = 'grab';
          element.setAttribute('data-field', String(field));

          element.onmousedown = () => {
            element.style.cursor = 'grabbing';
          };

          element.ondragstart = (e) => {
            element.style.opacity = '0.5';
            e.dataTransfer?.setData('text/plain', String(field));
          };

          element.ondragover = (e) => {
            e.preventDefault();
            element.style.backgroundColor = color.hover;
          };

          element.ondragleave = () => {
            element.style.backgroundColor = '';
          };

          element.ondrop = (e) => {
            e.preventDefault();
            const draggedField = e.dataTransfer?.getData('text/plain');
            const targetField = element.getAttribute('data-field');

            if (draggedField && targetField && draggedField !== targetField) {
              setColumns((items) => {
                const oldIndex = items.findIndex((item) => String(item.field) === draggedField);
                const newIndex = items.findIndex((item) => String(item.field) === targetField);
                return arrayMove(items, oldIndex, newIndex);
              });
            }

            columnHeaders.forEach((h) => {
              const headerEl = h as HTMLElement;
              headerEl.style.opacity = '1';
              headerEl.style.backgroundColor = '';
              headerEl.style.cursor = 'grab';
            });
          };

          element.ondragend = () => {
            element.style.opacity = '1';
            element.style.cursor = 'grab';
            element.style.backgroundColor = '';
          };
        }
      });
    };

    const timer = setTimeout(setupDragAndDrop, 100);

    const observer = new MutationObserver(setupDragAndDrop);
    if (containerRef.current) {
      observer.observe(containerRef.current, { childList: true, subtree: true });
    }

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [columns, containerRef, setColumns, color.hover, isDragAndDrop]);
};
//testReview
