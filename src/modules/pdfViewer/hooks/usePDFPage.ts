import { useCallback, useMemo } from 'react';
import { usePDFContext } from './usePDFContext';

export const usePDFPage = () => {
  const currentPage = usePDFContext((s) => s.currentPage);
  const totalPages = usePDFContext((s) => s.totalPages);
  const setCurrent = usePDFContext((s) => s.setCurrentPage);

  const next = useCallback(() => {
    if (currentPage < totalPages) setCurrent(currentPage + 1);
  }, [currentPage, totalPages, setCurrent]);

  const prev = useCallback(() => {
    if (currentPage > 1) setCurrent(currentPage - 1);
  }, [currentPage, setCurrent]);

  const goto = useCallback(
    (p: number) => {
      if (p >= 1 && p <= totalPages) {
        setCurrent(p);
      }
    },
    [totalPages, setCurrent]
  );

  const canNext = useMemo(() => currentPage < totalPages, [currentPage, totalPages]);
  const canPrev = useMemo(() => currentPage > 1, [currentPage]);

  return { currentPage, totalPages, next, prev, goto, canNext, canPrev };
};
