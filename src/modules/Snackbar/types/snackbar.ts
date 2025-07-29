export type SnackbarSeverity = 'error' | 'warning' | 'info' | 'success';

export interface SnackbarMessage {
  id: string;
  message: string;
  severity?: SnackbarSeverity;
  autoHideDuration?: number;
}

export interface SnackbarStore {
  // State
  messages: SnackbarMessage[];
  currentMessage: SnackbarMessage | null;
  open: boolean;

  // Actions
  openSnackbar: (message: string, severity?: SnackbarSeverity, autoHideDuration?: number) => void;
  closeSnackbar: () => void;
  removeMessage: (id: string) => void;
  clearAll: () => void;
}
