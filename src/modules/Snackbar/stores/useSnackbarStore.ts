import { v4 as uuidv4 } from 'uuid';
import { createStore } from 'zustand';
import type { SnackbarMessage, SnackbarSeverity, SnackbarStore } from '../types/snackbar';

export const createSnackbarStore = () =>
  createStore<SnackbarStore>((set, get) => ({
    messages: [],
    currentMessage: null,
    open: false,

    openSnackbar: (message: string, severity?: SnackbarSeverity, autoHideDuration = 6000) => {
      const newMessage: SnackbarMessage = {
        id: `snackbar-${uuidv4()}`,
        message,
        severity,
        autoHideDuration,
      };

      const state = get();

      if (state.open && state.currentMessage) {
        set({ open: false });
        setTimeout(() => {
          set({
            messages: [...state.messages, newMessage],
            currentMessage: newMessage,
            open: true,
          });
        }, 150);
      } else {
        set({
          messages: [...state.messages, newMessage],
          currentMessage: newMessage,
          open: true,
        });
      }
    },

    closeSnackbar: () => {
      set({ open: false });
    },

    removeMessage: (id: string) => {
      const state = get();
      const filteredMessages = state.messages.filter((msg) => msg.id !== id);

      set({
        messages: filteredMessages,
        currentMessage: state.currentMessage?.id === id ? null : state.currentMessage,
        open: state.currentMessage?.id === id ? false : state.open,
      });
    },

    clearAll: () => {
      set({
        messages: [],
        currentMessage: null,
        open: false,
      });
    },
  }));
