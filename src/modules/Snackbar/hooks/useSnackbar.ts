import { useCallback } from 'react';
import { useSnackbarContext } from './useSnackbarContext';

/**
 * Snackbar用のビジネスロジックフック
 *
 * @example
 * const { openSnackbar, closeSnackbar } = useSnackbar();
 * openSnackbar('成功しました', 'success');
 */
export function useSnackbar() {
  const openSnackbar = useSnackbarContext((state) => state.openSnackbar);
  const closeSnackbar = useSnackbarContext((state) => state.closeSnackbar);
  const clearAll = useSnackbarContext((state) => state.clearAll);
  const showSuccess = useCallback(
    (message: string, autoHideDuration?: number) => {
      openSnackbar(message, 'success', autoHideDuration);
    },
    [openSnackbar]
  );

  const showError = useCallback(
    (message: string, autoHideDuration?: number) => {
      openSnackbar(message, 'error', autoHideDuration);
    },
    [openSnackbar]
  );

  const showWarning = useCallback(
    (message: string, autoHideDuration?: number) => {
      openSnackbar(message, 'warning', autoHideDuration);
    },
    [openSnackbar]
  );

  const showInfo = useCallback(
    (message: string, autoHideDuration?: number) => {
      openSnackbar(message, 'info', autoHideDuration);
    },
    [openSnackbar]
  );
  return {
    openSnackbar,
    closeSnackbar,
    clearAll,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };
}
